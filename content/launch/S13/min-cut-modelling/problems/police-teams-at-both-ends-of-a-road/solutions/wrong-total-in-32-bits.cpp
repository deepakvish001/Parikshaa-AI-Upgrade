#include <bits/stdc++.h>
using namespace std;

struct Flow {
    vector<int> first, nxt, to;
    vector<long long> cap;
    Flow(int n) : first(n, -1) {}
    void half(int u, int v, long long c) {
        to.push_back(v);
        cap.push_back(c);
        nxt.push_back(first[u]);
        first[u] = (int)to.size() - 1;
    }
    void add(int u, int v, long long c, long long back) {
        half(u, v, c);
        half(v, u, back);
    }
    long long run(int s, int t) {
        long long total = 0;
        int n = first.size();
        vector<int> path;
        while (true) {
            vector<int> level(n, -1), line{s};
            level[s] = 0;
            for (size_t i = 0; i < line.size() && level[t] < 0; i++) {
                int u = line[i];
                for (int e = first[u]; e != -1; e = nxt[e]) {
                    if (cap[e] > 0 && level[to[e]] < 0) {
                        level[to[e]] = level[u] + 1;
                        line.push_back(to[e]);
                    }
                }
            }
            if (level[t] < 0) return total;
            vector<int> at = first;
            path.clear();
            int u = s;
            while (true) {
                if (u == t) {
                    long long push = LLONG_MAX;
                    for (int e : path) push = min(push, cap[e]);
                    total += push;
                    int cut = 0;
                    for (int i = (int)path.size() - 1; i >= 0; i--) {
                        cap[path[i]] -= push;
                        cap[path[i] ^ 1] += push;
                        if (cap[path[i]] == 0) cut = i;
                    }
                    u = to[path[cut] ^ 1];
                    path.resize(cut);
                    continue;
                }
                int e = at[u];
                while (e != -1 && !(cap[e] > 0 && level[to[e]] == level[u] + 1)) e = nxt[e];
                at[u] = e;
                if (e != -1) {
                    path.push_back(e);
                    u = to[e];
                } else if (path.empty()) {
                    break;
                } else {
                    level[u] = -1;
                    u = to[path.back() ^ 1];
                    path.pop_back();
                }
            }
        }
    }
};

// cost[i] = {a, b}; busy: {u, v, p}; rules: {u, v, q}; junctions are 0..n-1. Return the smallest total.
long long cheapestDuty(const vector<array<int, 2>>& cost, const vector<array<int, 3>>& busy,
                       const vector<array<int, 3>>& rules) {
    int n = cost.size(), s = 2 * n, t = 2 * n + 1;
    Flow flow(2 * n + 2);
    // node i on the side of s: one team; node n + i on the side of t: one team
    for (int i = 0; i < n; i++) {
        int first = cost[i][0], second = cost[i][1];
        flow.add(i, t, first, 0);
        flow.add(s, n + i, first, 0);
        flow.add(i, n + i, second - first, 0);  // viz: junction
    }
    for (auto& [u, v, p] : busy) {
        flow.add(n + v, u, p, 0);
        flow.add(n + u, v, p, 0);
    }
    for (auto& [u, v, q] : rules) {
        flow.add(v, u, q, 0);
        flow.add(n + u, n + v, q, 0);
    }
    int total = (int)flow.run(s, t);
    return total;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m, r;
    cin >> n >> m >> r;
    vector<array<int, 2>> cost(n);
    for (auto& [a, b] : cost) cin >> a >> b;
    vector<array<int, 3>> busy(m), rules(r);
    for (auto* list : {&busy, &rules}) {
        for (auto& [u, v, p] : *list) {
            cin >> u >> v >> p;
            u--;
            v--;
        }
    }
    cout << cheapestDuty(cost, busy, rules) << '\n';
    return 0;
}
