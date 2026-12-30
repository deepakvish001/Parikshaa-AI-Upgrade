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
    struct State {
        string name;
        int due, every;
        vector<int> after;  // places in the list
        int done = 0, used = 0;
        int live = 0;  // the number of the last claim not answered, or 0
        int from = 0;  // no claim before this time
    };

    int lease, pause, tries;
    vector<State> states;  // in the order of the list
    vector<int> owner;     // claim n is at n - 1: the place of its job

    bool canStart(const State& s, int now) {
        if (s.done > 0 && s.every == 0) return false;
        if (s.due > now || s.from > now || s.used >= tries) return false;
        return all_of(s.after.begin(), s.after.end(), [&](int other) { return states[other].done > s.done; });
    }

public:
    Scheduler(const vector<Job>& jobs, int lease, int pause, int tries) : lease(lease), pause(pause), tries(tries) {
        map<string, int> place;
        for (const Job& job : jobs) {
            State state{job.name, job.at, job.every, {}};
            for (const string& other : job.after) state.after.push_back(place[other]);
            place[job.name] = states.size();
            states.push_back(state);
        }
    }

    // The job to work on, or nullopt when no job can start.
    optional<Claim> claim(int now) {
        int best = -1;
        for (int i = 0; i < (int)states.size(); i++)
            if (canStart(states[i], now) && (best < 0 || states[i].due < states[best].due)) best = i;
        if (best < 0) return nullopt;
        owner.push_back(best);
        State& s = states[best];
        s.used++;
        s.live = owner.size();
        s.from = now + lease;
        return Claim{s.name, s.live};
    }

    string finish(int now, int number, bool ok) {
        State& s = states[owner[number - 1]];
        if (s.live != number || now >= s.from) return "late";
        s.live = 0;
        if (ok) {
            s.done++;
            s.due += s.every;
            s.used = s.from = 0;
            return "done";
        }
        s.from = now + pause;
        return s.used < tries ? "retry" : "stopped";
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
