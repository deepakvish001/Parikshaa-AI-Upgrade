#include <bits/stdc++.h>
using namespace std;

// links[i] = {u, v, t, c}. Return the smallest time, or -1.
long long fastestSignal(int n, int D, int a, int b, int s, const vector<array<int, 4>>& links) {
    if (n == 1) return 0;
    map<pair<int, int>, int> ids;
    vector<vector<pair<int, long long>>> out;
    vector<int> tower;
    auto port = [&](int u, int c) {
        auto it = ids.find({u, c});
        if (it != ids.end()) return it->second;
        int x = out.size();
        ids[{u, c}] = x;
        out.push_back({});
        tower.push_back(u);
        return x;
    };
    int start = port(1, s);
    for (auto& e : links) {
        int x = port(e[0], e[3]), y = port(e[1], e[3]);
        out[x].push_back({y, e[2]});
        out[y].push_back({x, e[2]});
    }
    // the map lists the ports of one tower together, by channel
    for (auto it = ids.begin(); it != ids.end();) {
        auto first = it;
        int u = it->first.first;
        while (it != ids.end() && it->first.first == u) {
            auto nx = next(it);
            if (nx == ids.end() || nx->first.first != u) nx = first;
            long long gap = ((nx->first.second - it->first.second) % D + D) % D;
            if (nx->second != it->second) {
                out[it->second].push_back({nx->second, a * gap});
                out[nx->second].push_back({it->second, b * gap});
            }
            ++it;
        }
    }
    vector<long long> best(out.size(), LLONG_MAX);
    priority_queue<pair<long long, int>, vector<pair<long long, int>>, greater<pair<long long, int>>> heap;
    best[start] = 0;
    heap.push({0, start});
    while (!heap.empty()) {
        auto [d, x] = heap.top();
        heap.pop();
        if (d > best[x]) continue;
        if (tower[x] == n) return (int)d;  // viz: pop
        for (auto [y, w] : out[x]) {
            if (d + w < best[y]) {
                best[y] = d + w;
                heap.push({best[y], y});
            }
        }
    }
    return -1;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m, D, a, b, s;
    cin >> n >> m >> D >> a >> b >> s;
    vector<array<int, 4>> links(m);
    for (auto& e : links) cin >> e[0] >> e[1] >> e[2] >> e[3];
    cout << fastestSignal(n, D, a, b, s, links) << '\n';
    return 0;
}
