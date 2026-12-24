#include <bits/stdc++.h>
using namespace std;

// t[i] is the time of room i + 1; rules holds {u, v}. Return n numbers.
vector<long long> spareHours(const vector<long long>& t, const vector<pair<int, int>>& rules) {
    int n = t.size();
    vector<vector<int>> after(n);
    vector<int> waiting(n, 0), order;
    for (auto [u, v] : rules) {
        after[u - 1].push_back(v - 1);
        waiting[v - 1]++;
    }
    for (int i = 0; i < n; i++)
        if (waiting[i] == 0) order.push_back(i);
    vector<long long> start(n, 0);
    long long total = 0;
    for (size_t i = 0; i < order.size(); i++) {
        int room = order[i];
        long long done = start[room] + t[room];
        if (done > total) total = done;
        for (int v : after[room]) {
            if (done > start[v]) start[v] = done;
            if (--waiting[v] == 0) order.push_back(v);
        }
    }
    vector<long long> end(n, total), spare(n, 0);
    for (int i = n - 1; i >= 0; i--) {
        int room = order[i];
        if (!after[room].empty()) end[room] = 0;
        for (int v : after[room])
            if (end[v] - t[v] > end[room]) end[room] = end[v] - t[v];
        spare[room] = end[room] - t[room] - start[room];  // viz: back
    }
    return spare;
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
    for (long long x : spareHours(t, rules)) cout << x << ' ';
    cout << '\n';
    return 0;
}
