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

// needs[t] = {play, prop, hire}, numbered from 1. Return the largest profit.
long long bestProfit(const vector<int>& fee, const vector<int>& price, const vector<array<int, 3>>& needs) {
    int n = fee.size(), m = price.size();
    Net net(n + m + 2);
    int sink = n + m + 1;
    long long total = 0;
    for (int i = 0; i < n; i++) {
        net.add(0, 1 + i, fee[i]);
        total += fee[i];
    }
    for (int j = 0; j < m; j++) net.add(1 + n + j, sink, price[j]);
    for (const auto& need : needs) {
        net.add(need[0], n + need[1], need[2]);  // viz: need
    }
    return total - net.flow(0, sink);
}

int main() {
    int n, m, k;
    cin >> n >> m >> k;
    vector<int> fee(n), price(m);
    vector<array<int, 3>> needs(k);
    for (int& x : fee) cin >> x;
    for (int& x : price) cin >> x;
    for (auto& t : needs) cin >> t[0] >> t[1] >> t[2];
    cout << bestProfit(fee, price, needs) << '\n';
    return 0;
}
