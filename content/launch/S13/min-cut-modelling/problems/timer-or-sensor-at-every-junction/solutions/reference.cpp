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

// timer[1..n], sensor[1..n]; each road is {u, v, kind, w}. Return the smallest total.
long long cheapestSignals(int n, const vector<int>& timer, const vector<int>& sensor, const vector<array<int, 4>>& roads) {
    vector<vector<pair<int, int>>> near(n + 1);
    for (auto& r : roads) {
        near[r[0]].push_back({r[1], r[2]});
        near[r[1]].push_back({r[0], r[2]});
    }
    vector<int> mark(n + 1, -1);
    for (int start = 1; start <= n; start++) {
        if (mark[start] != -1) continue;
        mark[start] = 0;
        vector<int> stack{start};
        while (!stack.empty()) {
            int u = stack.back();
            stack.pop_back();
            for (auto [v, kind] : near[u]) {
                if (mark[v] == -1) {
                    mark[v] = mark[u] ^ kind;  // viz: mark
                    stack.push_back(v);
                }
            }
        }
    }
    Flow flow(n + 2);
    int s = 0, t = n + 1;
    for (int i = 1; i <= n; i++) {
        int here = timer[i], there = sensor[i];
        if (mark[i]) swap(here, there);
        flow.add(s, i, there, 0);
        flow.add(i, t, here, 0);
    }
    for (auto& r : roads) flow.add(r[0], r[1], r[3], r[3]);
    return flow.run(s, t);
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m;
    cin >> n >> m;
    vector<int> timer(n + 1), sensor(n + 1);
    for (int i = 1; i <= n; i++) cin >> timer[i];
    for (int i = 1; i <= n; i++) cin >> sensor[i];
    vector<array<int, 4>> roads(m);
    for (auto& r : roads) cin >> r[0] >> r[1] >> r[2] >> r[3];
    cout << cheapestSignals(n, timer, sensor, roads) << '\n';
    return 0;
}
