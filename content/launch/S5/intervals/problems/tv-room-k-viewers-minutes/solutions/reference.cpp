#include <bits/stdc++.h>
using namespace std;

// views: (l, r) pairs; a student watches during [l, r). Returns {peak, crowded minutes}.
pair<int, long long> crowdReport(const vector<pair<int, int>>& views, int k) {
    // Sweep line: +1 when someone sits down, -1 when someone leaves.
    vector<pair<int, int>> events;
    events.reserve(2 * views.size());
    for (auto& v : views) {
        events.push_back({v.first, 1});
        events.push_back({v.second, -1});
    }
    // At the same minute (x, -1) sorts before (x, 1): a student leaving at x is gone before one arriving sits.
    sort(events.begin(), events.end());
    int active = 0, peak = 0, prev = 0;
    long long crowded = 0;
    for (auto& e : events) {
        int x = e.first, d = e.second;
        if (active >= k) {
            // From prev to x the number of watchers did not change, and it was at least k.
            crowded += x - prev;  // viz: crowd
        }
        prev = x;
        active += d;
        if (active > peak) {
            peak = active;  // viz: peak
        }
    }
    return {peak, crowded};
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int t;
    cin >> t;
    string out;
    while (t--) {
        int n, k;
        cin >> n >> k;
        vector<pair<int, int>> views(n);
        for (auto& v : views) cin >> v.first >> v.second;
        pair<int, long long> res = crowdReport(views, k);
        out += to_string(res.first) + " " + to_string(res.second) + "\n";
    }
    cout << out;
    return 0;
}
