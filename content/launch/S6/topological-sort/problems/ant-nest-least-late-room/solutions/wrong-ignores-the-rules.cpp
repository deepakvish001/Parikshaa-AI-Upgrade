#include <bits/stdc++.h>
using namespace std;

// t[i], d[i] belong to room i + 1; rules holds {u, v}. Return the value or -1.
long long smallestLateness(const vector<long long>& t, const vector<long long>& d, const vector<pair<int, int>>& rules) {
    int n = t.size();
    {
        vector<pair<long long, long long>> jobs;
        for (int i = 0; i < n; i++) jobs.push_back({d[i], t[i]});
        sort(jobs.begin(), jobs.end());
        long long now = 0, late = 0;
        for (auto& j : jobs) {
            now += j.second;
            if (now - j.first > late) late = now - j.first;
        }
        return late;
    }
    vector<vector<int>> before(n);
    vector<int> later(n, 0);
    for (auto [u, v] : rules) {
        before[v - 1].push_back(u - 1);
        later[u - 1]++;
    }
    priority_queue<pair<long long, int>> open;
    long long hour = 0, worst = 0;
    for (int i = 0; i < n; i++) {
        hour += t[i];
        if (later[i] == 0) open.push({d[i], i});
    }
    int placed = 0;
    while (!open.empty()) {
        int room = open.top().second;
        open.pop();
        if (hour - d[room] > worst) worst = hour - d[room];  // viz: last
        hour -= t[room];
        placed++;
        for (int u : before[room])
            if (--later[u] == 0) open.push({d[u], u});
    }
    return placed == n ? worst : -1;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m;
    cin >> n >> m;
    vector<long long> t(n), d(n);
    for (auto& x : t) cin >> x;
    for (auto& x : d) cin >> x;
    vector<pair<int, int>> rules(m);
    for (auto& r : rules) cin >> r.first >> r.second;
    cout << smallestLateness(t, d, rules) << '\n';
    return 0;
}
