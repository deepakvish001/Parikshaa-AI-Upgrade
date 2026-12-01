#include <bits/stdc++.h>
using namespace std;

// Worked example 4: one printer, 1 page per minute. When it is free, it takes
// the waiting job with the fewest pages (tie: earlier arrival, then smaller id).
// An event loop: jump the clock, let every arrived job in, take the best one.
int main() {
    vector<array<int, 2>> job = {{0, 8}, {1, 4}, {2, 9}, {3, 5}, {12, 2}, {12, 2}, {34, 3}};  // {arrival, pages}, sorted by arrival
    int n = job.size(), next = 0;
    long long now = 0, totalWait = 0;
    priority_queue<tuple<int, int, int>, vector<tuple<int, int, int>>, greater<>> ready;  // (pages, arrival, id)
    while (next < n || !ready.empty()) {
        if (ready.empty() && job[next][0] > now) {
            cout << "idle from " << now << " to " << job[next][0] << "\n";
            now = job[next][0];  // nothing to print: jump to the next arrival
        }
        while (next < n && job[next][0] <= now) { ready.push({job[next][1], job[next][0], next}); next++; }
        auto [pages, arr, id] = ready.top();
        ready.pop();
        long long wait = now - arr;
        totalWait += wait;
        cout << "minute " << now << ": job " << id << " (" << pages << " pages), waited " << wait
             << ", done at " << now + pages << "\n";
        now += pages;
    }
    cout << "total wait: " << totalWait << " minutes\n";
}
