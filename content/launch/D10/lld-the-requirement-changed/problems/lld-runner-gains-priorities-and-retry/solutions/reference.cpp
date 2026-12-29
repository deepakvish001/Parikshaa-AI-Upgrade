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
    int times, wait;

public:
    FixedRetry(int times, int wait) : times(times), wait(wait) {}
    int waitAfter(int attempt) const override { return attempt <= times ? wait : -1; }
};

class DoublingRetry : public RetryPlan {
    int times, first;

public:
    DoublingRetry(int times, int first) : times(times), first(first) {}
    int waitAfter(int attempt) const override { return attempt <= times ? first << (attempt - 1) : -1; }
};

class Task {
    string id_, end;
    shared_ptr<Job> job;
    int priority_;
    shared_ptr<RetryPlan> plan;
    int readyAt, attempts = 0;
    bool paused = false;

public:
    Task(const string& id, shared_ptr<Job> job, int priority, shared_ptr<RetryPlan> plan, int readyAt)
        : id_(id), job(move(job)), priority_(priority), plan(move(plan)), readyAt(readyAt) {}
    const string& id() const { return id_; }
    int priority() const { return priority_; }
    bool canRun(int clock) const { return end.empty() && !paused && readyAt <= clock; }
    void run(int clock) {
        attempts++;
        if (job->run(attempts)) {
            end = "done";
            return;
        }
        int wait = plan->waitAfter(attempts);
        if (wait < 0) end = "failed";
        else readyAt = clock + 1 + wait;
    }
    string state(int clock) const {
        if (!end.empty()) return end;
        if (paused) return "paused";
        return canRun(clock) ? "ready" : "waiting";
    }
    bool setPaused(bool value) {
        if (!end.empty() || paused == value) return false;
        paused = value;
        return true;
    }
};

class Runner {
    int clock_ = 0;
    bool stopped = false;
    vector<shared_ptr<Task>> tasks; // in the order of submitting

    shared_ptr<Task> find(const string& id) const {
        for (const auto& task : tasks) if (task->id() == id) return task;
        return nullptr;
    }
    vector<shared_ptr<Task>> line(int at) const {
        vector<shared_ptr<Task>> able;
        for (const auto& task : tasks) if (task->canRun(at)) able.push_back(task);
        stable_sort(able.begin(), able.end(), [](const auto& a, const auto& b) { return a->priority() > b->priority(); });
        return able;
    }
    bool setStopped(bool value) {
        bool changed = stopped != value;
        stopped = value;
        return changed;
    }

public:
    bool submit(const string& id, shared_ptr<Job> job, int priority, shared_ptr<RetryPlan> plan) {
        if (find(id)) return false;
        tasks.push_back(make_shared<Task>(id, job, priority, plan, clock_ + 1));
        return true;
    }
    string tick() {
        clock_++;
        if (stopped) return "";
        vector<shared_ptr<Task>> able = line(clock_);
        if (able.empty()) return "";
        able[0]->run(clock_);
        return able[0]->id();
    }
    string state(const string& id) const {
        shared_ptr<Task> task = find(id);
        return task ? task->state(clock_ + 1) : "unknown";
    }
    vector<string> ready() const {
        vector<string> ids;
        for (const auto& task : line(clock_ + 1)) ids.push_back(task->id());
        return ids;
    }
    bool pause(const string& id) {
        shared_ptr<Task> task = find(id);
        return task && task->setPaused(true);
    }
    bool resume(const string& id) {
        shared_ptr<Task> task = find(id);
        return task && task->setPaused(false);
    }
    bool pauseAll() { return setStopped(true); }
    bool resumeAll() { return setStopped(false); }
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
