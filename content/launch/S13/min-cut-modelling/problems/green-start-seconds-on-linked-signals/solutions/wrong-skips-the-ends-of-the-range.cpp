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

// cost[i][x] for i = 1..n, x = 0..K; each link is {i, j, d, w}. Return the smallest sum.
long long cheapestTiming(int n, int K, const vector<vector<int>>& cost, const vector<array<int, 4>>& links) {
    const long long INF = 100000000000000LL;
    int s = 0, t = n * K + 1;
    auto node = [&](int i, int k) {
        if (k <= 0) return s;
        if (k > K) return t;
        return (i - 1) * K + k;
    };
    Flow flow(n * K + 2);
    for (int i = 1; i <= n; i++) {
        for (int x = 0; x <= K; x++) {
            long long back = x > 0 && x < K ? INF : 0;
            flow.add(node(i, x), node(i, x + 1), cost[i][x], back);
        }
    }
    for (auto [i, j, d, w] : links) {
        for (int y = max(1, d + 1); y <= min(K, K + d); y++) {
            flow.add(node(j, y), node(i, y - d), w, 0);  // viz: late
        }
    }
    return flow.run(s, t);
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m, K;
    cin >> n >> m >> K;
    vector<vector<int>> cost(n + 1, vector<int>(K + 1));
    for (int i = 1; i <= n; i++) for (int& x : cost[i]) cin >> x;
    vector<array<int, 4>> links(m);
    for (auto& r : links) cin >> r[0] >> r[1] >> r[2] >> r[3];
    cout << cheapestTiming(n, K, cost, links) << '\n';
    return 0;
}
