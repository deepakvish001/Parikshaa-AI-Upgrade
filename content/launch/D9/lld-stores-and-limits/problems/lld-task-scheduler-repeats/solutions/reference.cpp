#include <bits/stdc++.h>
using namespace std;

struct Job {
    virtual ~Job() = default;
    virtual bool run(long long now) = 0;
};

class Task {
    int priority, order;
    long long due, every;
    shared_ptr<Job> job;
    bool wentWell = false, finished = false;

public:
    const string name;
    set<const Task*> waitsFor;

    Task(const string& name, int priority, long long start, long long every, shared_ptr<Job> job, int order)
        : priority(priority), order(order), due(start), every(every), job(move(job)), name(name) {}
    bool canRun(long long now) const {
        return !finished && due <= now &&
               all_of(waitsFor.begin(), waitsFor.end(), [](const Task* t) { return t->wentWell; });
    }
    bool before(const Task& other) const {
        return make_tuple(-priority, due, order) < make_tuple(-other.priority, other.due, other.order);
    }
    void run(long long now) {
        if (job->run(now)) wentWell = true;
        if (every == 0) finished = true;
        else due = now + every;
    }
    bool reaches(const Task* goal) const {
        set<const Task*> seen{this};
        vector<const Task*> todo{this};
        while (!todo.empty()) {
            const Task* task = todo.back();
            todo.pop_back();
            for (const Task* t : task->waitsFor)
                if (seen.insert(t).second) todo.push_back(t);
        }
        return seen.count(goal) > 0;
    }
};

class Scheduler {
    map<string, unique_ptr<Task>> tasks;
    int added = 0;

    Task* get(const string& name) {
        auto it = tasks.find(name);
        return it == tasks.end() ? nullptr : it->second.get();
    }

public:
    bool add(const string& name, int priority, long long start, long long every, shared_ptr<Job> job) {
        if (get(name)) return false;
        tasks[name] = make_unique<Task>(name, priority, start, every, move(job), added++);
        return true;
    }
    bool runAfter(const string& name, const string& other) {
        Task *task = get(name), *first = get(other);
        if (!task || !first || first->reaches(task)) return false;
        task->waitsFor.insert(first);
        return true;
    }
    bool cancel(const string& name) {
        Task* gone = get(name);
        if (!gone) return false;
        for (auto& [key, task] : tasks) task->waitsFor.erase(gone);
        tasks.erase(name);
        return true;
    }
    vector<string> runDue(long long now) {
        vector<string> ran;
        while (true) {
            Task* best = nullptr;
            for (auto& [key, task] : tasks)
                if (task->canRun(now) && (!best || task->before(*best))) best = task.get();
            if (!best) return ran;
            best->run(now);
            ran.push_back(best->name);
        }
    }
};

// ---- The program around your class. ----
using Log = map<string, vector<long long>>;

class NotingJob : public Job {
    string name, kind;
    Scheduler& scheduler;
    Log& log;
    int runs = 0;

public:
    NotingJob(string name, string kind, Scheduler& scheduler, Log& log)
        : name(name), kind(kind), scheduler(scheduler), log(log) {}
    bool run(long long now) override {
        log[name].push_back(now);
        runs++;
        string extra = name + "-x";
        if (kind == "adds") scheduler.add(extra, 5, now, 0, make_shared<NotingJob>(extra, "ok", scheduler, log));
        return kind != "bad" && (kind != "second" || runs > 1);
    }
};

template <class T>
void print(const vector<T>& items) {
    if (items.empty()) cout << "-";
    for (size_t i = 0; i < items.size(); i++) cout << (i ? " " : "") << items[i];
    cout << "\n";
}

int main() {
    int q;
    cin >> q;
    auto scheduler = make_unique<Scheduler>();
    Log log;
    while (q--) {
        string command, name, other;
        long long priority, start, every;
        cin >> command;
        if (command == "new") {
            scheduler = make_unique<Scheduler>();
            log.clear();
            continue;
        }
        cin >> name;
        if (command == "add") {
            cin >> priority >> start >> every >> other;
            auto job = make_shared<NotingJob>(name, other, *scheduler, log);
            cout << (scheduler->add(name, priority, start, every, job) ? "yes\n" : "no\n");
        } else if (command == "after") {
            cin >> other;
            cout << (scheduler->runAfter(name, other) ? "yes\n" : "no\n");
        } else if (command == "cancel") cout << (scheduler->cancel(name) ? "yes\n" : "no\n");
        else if (command == "run") print(scheduler->runDue(stoll(name)));
        else print(log[name]);
    }
}
