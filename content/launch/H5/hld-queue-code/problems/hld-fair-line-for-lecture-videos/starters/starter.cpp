#include <bits/stdc++.h>
using namespace std;

// A video and the customer it belongs to.
struct Job {
    string customer, video;
};

class FairLine {
public:
    FairLine(int cap) {
        // TODO: what do you keep for each customer, and what for the circle?
    }

    void add(const string& customer, const string& video) {
    }

    optional<Job> take() {
        return nullopt;
    }

    void done(const string& customer, const string& video) {
    }

    void crash(const string& customer, const string& video) {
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
