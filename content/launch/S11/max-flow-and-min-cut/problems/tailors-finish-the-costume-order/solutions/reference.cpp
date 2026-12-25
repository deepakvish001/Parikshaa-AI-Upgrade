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

// Return the earliest minute by which all pieces can be finished, or -1.
long long earliestMinute(const vector<int>& need, const vector<int>& ready, const vector<int>& per, const vector<string>& can) {
    int k = need.size(), w = ready.size();
    long long total = 0;
    for (int x : need) total += x;
    for (int j = 0; j < k; j++) {
        bool any = false;
        for (const string& row : can) any |= row[j] == '1';
        if (!any) return -1;
    }
    auto enough = [&](long long minute) {
        Net net(w + k + 2);
        int sink = w + k + 1;
        for (int i = 0; i < w; i++) {
            long long pieces = minute > ready[i] ? (minute - ready[i]) / per[i] : 0;
            net.add(0, 1 + i, pieces < total ? pieces : total);
            for (int j = 0; j < k; j++)
                if (can[i][j] == '1') net.add(1 + i, 1 + w + j, total);
        }
        for (int j = 0; j < k; j++) net.add(1 + w + j, sink, need[j]);
        return net.flow(0, sink) == total;
    };
    long long lo = 0, hi = 0;
    for (int i = 0; i < w; i++) {
        long long alone = ready[i] + per[i] * total;
        if (alone > hi) hi = alone;
    }
    while (lo < hi) {
        long long mid = (lo + hi) / 2;
        if (enough(mid)) hi = mid;  // viz: try
        else lo = mid + 1;
    }
    return lo;
}

int main() {
    int k, w;
    cin >> k >> w;
    vector<int> need(k), ready(w), per(w);
    vector<string> can(w);
    for (int& x : need) cin >> x;
    for (int i = 0; i < w; i++) cin >> ready[i] >> per[i] >> can[i];
    cout << earliestMinute(need, ready, per, can) << '\n';
    return 0;
}
