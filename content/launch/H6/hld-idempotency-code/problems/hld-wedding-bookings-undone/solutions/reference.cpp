#include <bits/stdc++.h>
using namespace std;

using Record = vector<string>;

struct Log {
    virtual void append(const Record& record) = 0;
    virtual vector<Record> records() = 0;
};

using Call = function<string(const string& wedding, const string& step, const string& op)>;

class Runner {
    struct Job {
        string wedding;
        vector<string> steps, booked;
    };

    Log& log;
    Call call;

    string ask(const string& wedding, const string& step, const string& op) {
        string answer = "busy";
        while (answer == "busy") answer = call(wedding, step, op);
        return answer;
    }

    // Do what is left of a wedding whose steps in booked have a record.
    void goOn(Job job) {
        for (size_t i = job.booked.size(); i < job.steps.size(); i++) {
            if (ask(job.wedding, job.steps[i], "do") == "no") {
                for (; i > 0; i--) ask(job.wedding, job.steps[i - 1], "undo");
                break;
            }
            log.append({"booked", job.wedding, job.steps[i]});
        }
        log.append({"end", job.wedding});
    }

public:
    Runner(Log& log, Call call) : log(log), call(call) {}

    void start(const string& wedding, const vector<string>& steps) {
        Record plan{"plan", wedding};
        plan.insert(plan.end(), steps.begin(), steps.end());
        log.append(plan);
        goOn({wedding, steps, {}});
    }

    void resume() {
        vector<Job> unfinished;
        for (const Record& r : log.records()) {
            auto job = find_if(unfinished.begin(), unfinished.end(), [&](const Job& j) { return j.wedding == r[1]; });
            if (r[0] == "plan") unfinished.push_back({r[1], {r.begin() + 2, r.end()}, {}});
            else if (r[0] == "booked") job->booked.push_back(r[2]);
            else unfinished.erase(job);
        }
        for (const Job& job : unfinished) goOn(job);
    }
};

// ---- The program around your class. ----
struct Crash {};

// The log, the other companies, and the crash that is planned.
struct World : Log {
    struct Step {
        string answer;
        int busy;
    };

    map<string, Step> steps;
    vector<string> tookPlace;
    int left = 0;

    void append(const Record& record) override {
        saved.push_back(record);
        action();
    }

    vector<Record> records() override { return saved; }

    string call(const string& wedding, const string& step, const string& op) {
        string me = wedding + " " + step;
        string answer = op == "undo" ? "ok" : steps.at(me).answer;
        if (++asked[me + " " + op] <= steps.at(me).busy) answer = "busy";
        if (answer == "ok" && (op == "do" ? held.insert(me).second : held.erase(me) > 0)) tookPlace.push_back(op + ":" + step);
        action();
        return answer;
    }

private:
    vector<Record> saved;
    map<string, int> asked;
    set<string> held;

    void action() {
        if (--left == 0) throw Crash();
    }
};

int main() {
    World world;
    optional<Runner> runner;
    auto server = [&] {
        runner.emplace(world, [&](const string& wedding, const string& step, const string& op) { return world.call(wedding, step, op); });
        runner->resume();
    };
    server();
    string line;
    getline(cin, line);
    for (int q = stoi(line); q > 0; q--) {
        getline(cin, line);
        istringstream words(line);
        string kind, wedding, plan, text;
        words >> kind >> wedding >> plan;
        vector<string> names;
        world.tookPlace.clear();
        while (words >> text) {
            size_t a = text.find(':'), b = text.rfind(':');
            names.push_back(text.substr(0, a));
            world.steps[wedding + " " + names.back()] = {text.substr(a + 1, b - a - 1), stoi(text.substr(b + 1))};
        }
        replace(plan.begin(), plan.end(), ',', ' ');
        istringstream crashes(plan);
        bool started = kind == "restart";
        for (bool over = false; !over;) {
            world.left = crashes >> text && text != "-" ? stoi(text) : 0;
            try {
                if (started) {
                    server();
                } else {
                    started = true;
                    runner->start(wedding, names);
                }
                over = true;
            } catch (const Crash&) {
                // The next turn starts the server again.
            }
        }
        cout << (kind == "book" ? wedding : "restart");
        for (const string& x : world.tookPlace) cout << " " << x;
        cout << (world.tookPlace.empty() ? " -\n" : "\n");
    }
}
