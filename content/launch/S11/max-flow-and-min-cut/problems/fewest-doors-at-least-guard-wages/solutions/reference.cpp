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

// doors[i] = {u, v, c}. Return {pay, number of locked doors}.
pair<long long, long long> cheapestLock(int n, const vector<array<int, 3>>& doors) {
    long long big = doors.size() + 1;
    Net net(n + 1);
    for (const auto& d : doors) {
        long long value = d[2] * big + 1;
        net.add(d[0], d[1], value, value);  // viz: door
    }
    long long best = net.flow(1, n);
    return {best / big, best % big};
}

int main() {
    int n, m;
    cin >> n >> m;
    vector<array<int, 3>> doors(m);
    for (auto& d : doors) cin >> d[0] >> d[1] >> d[2];
    auto [pay, locked] = cheapestLock(n, doors);
    cout << pay << ' ' << locked << '\n';
    return 0;
}
