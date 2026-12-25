#include <bits/stdc++.h>
using namespace std;

struct Net {
    vector<int> head, nx, to, level;
    vector<long long> cap;
    Net(int n) : head(n, -1), level(n, -1) {}
    void arc(int u, int v, long long c) {
        nx.push_back(head[u]);
        head[u] = to.size();
        to.push_back(v);
        cap.push_back(c);
    }
    int add(int u, int v, long long c, long long back = 0) {
        int e = to.size();
        arc(u, v, c);
        arc(v, u, back);
        return e;
    }
    long long flow(int s, int t) {
        long long total = 0;
        while (true) {
            fill(level.begin(), level.end(), -1);
            level[s] = 0;
            vector<int> q = {s};
            for (size_t h = 0; h < q.size(); h++)
                for (int e = head[q[h]]; e >= 0; e = nx[e])
                    if (cap[e] && level[to[e]] < 0) {
                        level[to[e]] = level[q[h]] + 1;
                        q.push_back(to[e]);
                    }
            if (level[t] < 0) return total;
            vector<int> it = head, path;
            int u = s;
            while (true) {
                if (u == t) {
                    long long f = LLONG_MAX;
                    for (int e : path) f = f < cap[e] ? f : cap[e];
                    for (int e : path) cap[e] -= f, cap[e ^ 1] += f;
                    total += f;
                    path.clear();
                    u = s;
                    continue;
                }
                int& e = it[u];
                while (e >= 0 && !(cap[e] && level[to[e]] == level[u] + 1)) e = nx[e];
                if (e >= 0) {
                    path.push_back(e);
                    u = to[e];
                } else if (u == s) {
                    break;
                } else {
                    level[u] = -1;
                    u = to[path.back() ^ 1];
                    path.pop_back();
                    it[u] = nx[it[u]];
                }
            }
        }
    }
};

// cost[i][t] is for actor i and slot t (from 0); pairs[j] = {u, v, w}, actors from 1.
long long cheapestSchedule(const vector<vector<int>>& cost, const vector<array<int, 3>>& pairs) {
    int n = cost.size(), k = cost[0].size();
    Net net(2 + n * (k - 1));
    for (int i = 0; i < n; i++) {
        int first = 2 + i * (k - 1);
        net.add(0, first, cost[i][0]);  // viz: chain
        for (int t = 1; t < k - 1; t++) net.add(first + t - 1, first + t, cost[i][t], 1000000000000LL);  // viz: next
        net.add(first + k - 2, 1, cost[i][k - 1]);
    }
    for (const auto& p : pairs)
        for (int t = 0; t < k - 1; t++) {
            int a = 2 + (p[0] - 1) * (k - 1) + t, b = 2 + (p[1] - 1) * (k - 1) + t;
            net.add(a, b, p[2], p[2]);
        }
    return net.flow(0, 1);
}

int main() {
    int n, k, m;
    cin >> n >> k >> m;
    vector<vector<int>> cost(n, vector<int>(k));
    vector<array<int, 3>> pairs(m);
    for (auto& row : cost)
        for (int& x : row) cin >> x;
    for (auto& p : pairs) cin >> p[0] >> p[1] >> p[2];
    cout << cheapestSchedule(cost, pairs) << '\n';
    return 0;
}
