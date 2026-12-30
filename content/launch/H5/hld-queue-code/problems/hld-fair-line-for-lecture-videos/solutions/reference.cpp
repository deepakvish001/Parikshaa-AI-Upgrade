#include <bits/stdc++.h>
using namespace std;

// A video and the customer it belongs to.
struct Job {
    string customer, video;
};

class FairLine {
    int cap;
    list<string> circle;  // customers with a video waiting, the next turn first
    unordered_map<string, deque<string>> queues;
    unordered_map<string, int> running;

    // The customer's queue, for a video that comes in: only an empty queue brings the customer into the circle.
    deque<string>& join(const string& customer) {
        deque<string>& queue = queues[customer];
        if (queue.empty()) circle.push_back(customer);
        return queue;
    }

public:
    FairLine(int cap) : cap(cap) {}

    void add(const string& customer, const string& video) {
        join(customer).push_back(video);
    }

    optional<Job> take() {
        for (auto turn = circle.begin(); turn != circle.end(); ++turn) {
            if (running[*turn] >= cap) continue;
            string customer = *turn;
            circle.erase(turn);
            running[customer]++;
            deque<string>& queue = queues[customer];
            string video = queue.front();
            queue.pop_front();
            if (!queue.empty()) circle.push_back(customer);
            return Job{customer, video};
        }
        return nullopt;
    }

    void done(const string& customer, const string& video) {
        running[customer]--;
    }

    void crash(const string& customer, const string& video) {
        running[customer]--;
        join(customer).push_front(video);
    }
};

// ---- The program around your class. ----
int main() {
    int q, cap;
    cin >> q >> cap;
    FairLine line(cap);
    map<string, Job> given;
    for (int i = 1; i < q; i++) {
        string kind, name;
        cin >> kind >> name;
        if (kind == "add") {
            string video;
            cin >> video;
            line.add(name, video);
        } else if (kind == "take") {
            optional<Job> job = line.take();
            if (job) given[name] = *job;
            cout << name << " " << (job ? job->customer + " " + job->video : "nothing") << "\n";
        } else if (given.count(name)) {
            Job job = given[name];
            given.erase(name);
            if (kind == "done") line.done(job.customer, job.video);
            else line.crash(job.customer, job.video);
        }
    }
}
