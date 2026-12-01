#include <bits/stdc++.h>
using namespace std;

// One printer, many jobs. The printer prints 1 page per second.
// A job prints at most 3 pages in one turn. If pages are left, it goes to the back of the line.
// Rule for ties: jobs that arrived during a turn join the line BEFORE the job that just printed.
struct Job { string name; int arrive, pages, left, finish; };

int main() {
    vector<Job> jobs = {{"A", 0, 5}, {"B", 1, 2}, {"C", 2, 4}, {"D", 9, 1}, {"E", 20, 2}};
    for (auto &j : jobs) j.left = j.pages;
    const int SLICE = 3;
    queue<int> line;                 // indices into jobs, in waiting order
    int t = 0, next = 0, n = jobs.size(), done = 0;
    auto admit = [&]() {             // everyone who has arrived by time t joins the line
        while (next < n && jobs[next].arrive <= t) line.push(next++);
    };
    admit();
    while (done < n) {
        if (line.empty()) {          // printer idle: jump to the next arrival
            cout << "t=" << t << " idle until " << jobs[next].arrive << "\n";
            t = jobs[next].arrive;
            admit();
            continue;
        }
        int i = line.front(); line.pop();
        int p = min(SLICE, jobs[i].left);
        cout << "t=" << t << ".." << t + p << " " << jobs[i].name << " prints " << p;
        t += p;
        jobs[i].left -= p;
        admit();                     // new arrivals first
        if (jobs[i].left > 0) {
            line.push(i);            // then the unfinished job goes to the back
            cout << ", " << jobs[i].left << " left\n";
        } else {
            jobs[i].finish = t;
            done++;
            cout << ", done\n";
        }
    }
    for (auto &j : jobs)
        cout << j.name << ": arrived " << j.arrive << ", finished " << j.finish
             << ", waited " << j.finish - j.arrive - j.pages << "\n";
    return 0;
}
