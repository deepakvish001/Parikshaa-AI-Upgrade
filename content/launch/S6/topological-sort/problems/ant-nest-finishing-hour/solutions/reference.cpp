#include <bits/stdc++.h>
using namespace std;

// t[i] is the time of room i + 1; rules holds {u, v}. Return the hour or -1.
long long nestReadyHour(const vector<long long>& t, const vector<pair<int, int>>& rules) {
    int n = t.size();
    vector<vector<int>> after(n);
    vector<int> waiting(n, 0), ready;
    for (auto [u, v] : rules) {
        after[u - 1].push_back(v - 1);
        waiting[v - 1]++;
    }
    for (int i = 0; i < n; i++)
        if (waiting[i] == 0) ready.push_back(i);
    vector<long long> start(n, 0);
    int done = 0;
    long long best = 0;
    while (!ready.empty()) {
        int room = ready.back();
        ready.pop_back();
        long long end = start[room] + t[room];  // viz: dig
        done++;
        if (end > best) best = end;
        for (int v : after[room]) {
            if (end > start[v]) start[v] = end;
            if (--waiting[v] == 0) ready.push_back(v);
        }
    }
    return done == n ? best : -1;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m;
    cin >> n >> m;
    vector<long long> t(n);
    for (auto& x : t) cin >> x;
    vector<pair<int, int>> rules(m);
    for (auto& r : rules) cin >> r.first >> r.second;
    cout << nestReadyHour(t, rules) << '\n';
    return 0;
}
