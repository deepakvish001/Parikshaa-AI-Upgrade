#include <bits/stdc++.h>
using namespace std;

struct Job {
    virtual ~Job() = default;
    virtual bool run(int attempt) = 0;
};

struct RetryPlan {
    virtual ~RetryPlan() = default;
    virtual int waitAfter(int attempt) const = 0;
};

class FixedRetry : public RetryPlan {
public:
    FixedRetry(int times, int wait) {} // TODO: new
    int waitAfter(int attempt) const override { return -1; }
};

class DoublingRetry : public RetryPlan {
public:
    DoublingRetry(int times, int first) {} // new
    int waitAfter(int attempt) const override { return -1; }
};

// Today: jobs run in the order they came, and each has one attempt.
class Runner {
    vector<pair<string, shared_ptr<Job>>> queue;
    map<string, string> states;

public:
    // new: priority and plan are not used yet
    bool submit(const string& id, shared_ptr<Job> job, int priority, shared_ptr<RetryPlan> plan) {
        if (states.count(id)) return false;
        states[id] = "ready";
        queue.push_back({id, job});
        return true;
    }

    string tick() {
        if (queue.empty()) return "";
        pair<string, shared_ptr<Job>> next = queue.front();
        queue.erase(queue.begin());
        states[next.first] = next.second->run(1) ? "done" : "failed";
        return next.first;
    }

    string state(const string& id) const { return states.count(id) ? states.at(id) : "unknown"; }
    vector<string> ready() const {
        vector<string> ids;
        for (auto& entry : queue) ids.push_back(entry.first);
        return ids;
    }

    // new
    bool pause(const string& id) { return false; }
    bool resume(const string& id) { return false; }
    bool pauseAll() { return false; }
    bool resumeAll() { return false; }
};

// ---- The program around your classes. ----
class ZigzagRetry : public RetryPlan {
    int last;

public:
    explicit ZigzagRetry(int last) : last(last) {}
    int waitAfter(int attempt) const override { return attempt >= last ? -1 : attempt % 2 ? 1 : 3; }
};

string runLog;

struct Flaky : Job {
    int fails;
    explicit Flaky(int fails) : fails(fails) {}
    bool run(int attempt) override {
        runLog += " " + to_string(attempt);
        return attempt > fails;
    }
};

struct Chain : Job {
    function<void()> submitNext;
    explicit Chain(function<void()> submitNext) : submitNext(move(submitNext)) {}
    bool run(int attempt) override {
        runLog += " " + to_string(attempt);
        submitNext();
        return true;
    }
};

int main() {
    int q;
    cin >> q;
    unique_ptr<Runner> runner;
    map<string, shared_ptr<RetryPlan>> plans;
    while (q--) {
        string name, id, word;
        int a, b;
        cin >> name;
        if (name == "runner") {
            runner = make_unique<Runner>();
            continue;
        }
        if (name == "plan") {
            cin >> id >> word >> a;
            if (word == "zigzag") plans[id] = make_shared<ZigzagRetry>(a);
            else {
                cin >> b;
                if (word == "fixed") plans[id] = make_shared<FixedRetry>(a, b);
                else plans[id] = make_shared<DoublingRetry>(a, b);
            }
            continue;
        }
        if (name == "tick") {
            runLog.clear();
            id = runner->tick();
            cout << (id.empty() ? "-" : id) << runLog << "\n";
        } else if (name == "ready") {
            vector<string> ids = runner->ready();
            if (ids.empty()) cout << "-";
            for (size_t i = 0; i < ids.size(); i++) cout << (i ? " " : "") << ids[i];
            cout << "\n";
        } else if (name == "state") {
            cin >> id;
            cout << runner->state(id) << "\n";
        } else {
            bool done;
            if (name == "job" || name == "chain") {
                string next;
                cin >> id >> a >> word >> next;
                shared_ptr<RetryPlan> plan = plans[word];
                shared_ptr<Job> job;
                Runner* r = runner.get();
                if (name == "job") job = make_shared<Flaky>(stoi(next));
                else job = make_shared<Chain>([=] { r->submit(next, make_shared<Flaky>(0), a, plan); });
                done = runner->submit(id, job, a, plan);
            } else if (name == "pauseall") done = runner->pauseAll();
            else if (name == "resumeall") done = runner->resumeAll();
            else {
                cin >> id;
                done = name == "pause" ? runner->pause(id) : runner->resume(id);
            }
            cout << (done ? "yes" : "no") << "\n";
        }
    }
}
