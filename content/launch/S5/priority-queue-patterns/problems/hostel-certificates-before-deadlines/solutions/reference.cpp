#include <bits/stdc++.h>
using namespace std;

// Take the courses in order of deadline. Keep the chosen ones in a max-heap of lengths.
// If the plan runs past a deadline, drop the longest course chosen so far.
// Returns {most courses, fewest total days for that many courses}.
pair<int, long long> bestPlan(const vector<long long>& dur, const vector<long long>& due) {
    int n = dur.size();
    vector<int> order(n);
    iota(order.begin(), order.end(), 0);
    sort(order.begin(), order.end(), [&](int a, int b) { return due[a] < due[b]; });
    priority_queue<long long> heap;
    long long total = 0;
    for (int i : order) {
        long long d = dur[i], e = due[i];
        heap.push(d);
        total += d;  // viz: take
        if (total > e) {
            long long longest = heap.top();
            heap.pop();
            total -= longest;  // viz: drop
        }
    }
    return {(int)heap.size(), total};
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int t;
    cin >> t;
    string out;
    while (t--) {
        int n;
        cin >> n;
        vector<long long> dur(n), due(n);
        for (int i = 0; i < n; i++) cin >> dur[i] >> due[i];
        auto r = bestPlan(dur, due);
        out += to_string(r.first) + " " + to_string(r.second) + "\n";
    }
    cout << out;
    return 0;
}
