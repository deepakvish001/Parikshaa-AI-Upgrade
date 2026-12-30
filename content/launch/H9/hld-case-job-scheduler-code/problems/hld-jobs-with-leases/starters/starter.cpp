#include <bits/stdc++.h>
using namespace std;

// One job of the list; after holds the names of jobs that come earlier in it.
struct Job {
    string name;
    int at, every;
    vector<string> after;
};

// What claim gives a worker.
struct Claim {
    string name;
    int number;
};

class Scheduler {
public:
    Scheduler(const vector<Job>& jobs, int lease, int pause, int tries) {
        // TODO: the settings and a record for each job
    }

    // The job to work on, or nullopt when no job can start.
    optional<Claim> claim(int now) {
        return nullopt;
    }

    string finish(int now, int number, bool ok) {
        return "late";
    }
};

// ---- The program around your class. ----
int main() {
    int q, lease, pause, tries;
    cin >> q >> lease >> pause >> tries;
    vector<Job> jobs;
    optional<Scheduler> scheduler;
    map<string, int> held;
    for (int i = 1; i < q; i++) {
        string word;
        cin >> word;
        if (word == "job") {
            Job job;
            string after;
            cin >> job.name >> job.at >> job.every >> after;
            istringstream parts(after == "-" ? "" : after);
            for (string name; getline(parts, name, ',');) job.after.push_back(name);
            jobs.push_back(job);
            continue;
        }
        if (!scheduler) scheduler.emplace(jobs, lease, pause, tries);
        int now;
        string worker;
        cin >> now >> worker;
        cout << worker << " ";
        if (word == "claim") {
            held.erase(worker);
            optional<Claim> got = scheduler->claim(now);
            if (got) held[worker] = got->number;
            cout << (got ? got->name + " " + to_string(got->number) : "none") << "\n";
        } else if (!held.count(worker)) {
            cout << "nothing\n";
        } else {
            int number = held[worker];
            held.erase(worker);
            cout << scheduler->finish(now, number, word == "ok") << "\n";
        }
    }
}
