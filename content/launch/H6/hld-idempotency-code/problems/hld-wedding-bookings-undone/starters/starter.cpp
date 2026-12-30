#include <bits/stdc++.h>
using namespace std;

using Record = vector<string>;

struct Log {
    virtual void append(const Record& record) = 0;
    virtual vector<Record> records() = 0;
};

using Call = function<string(const string& wedding, const string& step, const string& op)>;

class Runner {
    Log& log;
    Call call;

public:
    Runner(Log& log, Call call) : log(log), call(call) {}

    void start(const string& wedding, const vector<string>& steps) {
        // TODO: what goes to the log, and when?
    }

    void resume() {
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
