#include <bits/stdc++.h>
using namespace std;

// Return the earliest arrival second at junction n, or -1.
long long earliestArrival(int n, const vector<int>& u, const vector<int>& v, const vector<int>& len, const vector<int>& g, const vector<int>& r) {
    vector<vector<pair<int, int>>> near(n + 1);
    for (int i = 0; i < (int)u.size(); i++) {
        near[u[i]].push_back({v[i], i});
        near[v[i]].push_back({u[i], i});
    }
    vector<long long> best(n + 1, -1);
    best[1] = 0;
    priority_queue<pair<long long, int>, vector<pair<long long, int>>, greater<pair<long long, int>>> heap;
    heap.push({0, 1});
    while (!heap.empty()) {
        auto [time, x] = heap.top();
        heap.pop();
        if (time > best[x]) continue;
        if (x == n) return (int)time;  // viz: pop
        for (auto [y, i] : near[x]) {
            long long cycle = g[i] + r[i];
            long long wait = time % cycle;
            long long start = wait < g[i] ? time : time + cycle - wait;
            if (best[y] < 0 || start + len[i] < best[y]) {
                best[y] = start + len[i];
                heap.push({best[y], y});
            }
        }
    }
    return -1;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m;
    cin >> n >> m;
    vector<int> u(m), v(m), len(m), g(m), r(m);
    for (int i = 0; i < m; i++) cin >> u[i] >> v[i] >> len[i] >> g[i] >> r[i];
    cout << earliestArrival(n, u, v, len, g, r) << '\n';
    return 0;
}
