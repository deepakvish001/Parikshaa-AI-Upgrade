#include <bits/stdc++.h>
using namespace std;

struct JobQueue {
    virtual ~JobQueue() = default;
    virtual bool offer(const string& job) = 0;
    virtual string take() = 0;
    virtual int size() const = 0;
};

class PlainQueue : public JobQueue {
    deque<string> jobs;

public:
    bool offer(const string& job) override {
        jobs.push_back(job);
        return true;
    }
    string take() override {
        if (jobs.empty()) return "";
        string job = jobs.front();
        jobs.pop_front();
        return job;
    }
    int size() const override { return (int)jobs.size(); }
};

class BoundedQueue : public JobQueue {
    int limit;
    PlainQueue jobs;

public:
    explicit BoundedQueue(int limit) : limit(limit) {}
    bool offer(const string& job) override { return size() < limit && jobs.offer(job); }
    string take() override { return jobs.take(); }
    int size() const override { return jobs.size(); }
};

class NoRepeatQueue : public JobQueue {
    set<string> waiting;
    PlainQueue jobs;

public:
    bool offer(const string& job) override { return waiting.insert(job).second && jobs.offer(job); }
    string take() override {
        string job = jobs.take();
        waiting.erase(job);
        return job;
    }
    int size() const override { return jobs.size(); }
};

class QueueCheck {
public:
    string firstBroken(JobQueue& queue, const vector<string>& jobs) {
        vector<string> accepted;
        for (const auto& job : jobs) {
            if (queue.offer(job)) accepted.push_back(job);
            if (queue.size() != (int)accepted.size()) return "size";
        }
        for (const auto& job : accepted) if (queue.take() != job) return "order";
        if (queue.take() != "" || queue.size() != 0) return "empty";
        return "ok";
    }
};

// ---- The program around your classes. ----
class OddQueue : public JobQueue {
    string kind;
    int limit, ghosts = 0;
    deque<string> jobs;

public:
    OddQueue(const string& kind, int limit) : kind(kind), limit(limit) {}
    bool offer(const string& job) override {
        bool full = (int)jobs.size() >= limit;
        if (full && (kind == "silent" || kind == "liar")) {
            if (kind == "liar") ghosts++;
            return true;
        }
        jobs.push_back(job);
        return !(full && kind == "keeper");
    }
    string take() override {
        if (jobs.empty()) {
            ghosts = max(0, ghosts - 1);
            return "";
        }
        string job = kind == "stack" ? jobs.back() : jobs.front();
        if (kind == "sticky" && jobs.size() == 1) return job;
        if (kind == "stack") jobs.pop_back();
        else jobs.pop_front();
        return job;
    }
    int size() const override { return (int)jobs.size() + ghosts; }
};

unique_ptr<JobQueue> make(const string& kind, int limit) {
    if (kind == "plain") return make_unique<PlainQueue>();
    if (kind == "bounded") return make_unique<BoundedQueue>(limit);
    if (kind == "norepeat") return make_unique<NoRepeatQueue>();
    return make_unique<OddQueue>(kind, limit);
}

int main() {
    int q, limit;
    cin >> q;
    unique_ptr<JobQueue> queue = make("plain", 1);
    while (q--) {
        string what, word;
        cin >> what;
        if (what == "new") { cin >> word >> limit; queue = make(word, limit); }
        else if (what == "offer") { cin >> word; cout << (queue->offer(word) ? "in\n" : "refused\n"); }
        else if (what == "take") { word = queue->take(); cout << (word.empty() ? "-" : word) << "\n"; }
        else if (what == "size") cout << queue->size() << "\n";
        else {
            cin >> word >> limit;
            string rest, job;
            getline(cin, rest);
            istringstream words(rest);
            vector<string> jobs;
            while (words >> job) jobs.push_back(job);
            auto fresh = make(word, limit);
            cout << QueueCheck().firstBroken(*fresh, jobs) << "\n";
        }
    }
}
