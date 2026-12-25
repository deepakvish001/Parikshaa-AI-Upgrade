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

// passages[i] = {u, v, c}. Return the earliest minute, or -1.
int minutesToStage(int n, int k, const vector<array<int, 3>>& passages) {
    int limit = n + k;
    Net net(2 + n * (limit + 1));
    net.add(0, 2, k);
    long long sent = 0;
    for (int t = 1; t <= limit; t++) {
        int base = 2 + t * n;
        for (int r = 0; r < n; r++) net.add(base - n + r, base + r, k);
        for (const auto& p : passages) net.add(base - n + p[0] - 1, base + p[1] - 1, p[2]);
        net.add(base + n - 1, 1, k);
        sent += net.flow(0, 1);  // viz: minute
        if (sent == k) return t;
    }
    return -1;
}

int main() {
    int n, m, k;
    cin >> n >> m >> k;
    vector<array<int, 3>> passages(m);
    for (auto& p : passages) cin >> p[0] >> p[1] >> p[2];
    cout << minutesToStage(n, k, passages) << '\n';
    return 0;
}
