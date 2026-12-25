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

// height[1..n], -1 is free; each ramp is {u, v, up, down}. Return the smallest total.
long long cheapestDecks(int n, const vector<int>& height, const vector<array<int, 4>>& ramps) {
    const long long INF = 1000000000000LL;
    set<int> seen;
    for (int i = 1; i <= n; i++) if (height[i] != -1) seen.insert(height[i]);
    vector<int> built(seen.begin(), seen.end());
    int s = 0, t = n + 1;
    long long total = 0;
    for (size_t g = 1; g < built.size(); g++) {
        int low = built[g - 1], high = built[g];
        Flow flow(n + 2);
        for (int i = 1; i <= n; i++) {
            if (height[i] == high) flow.add(s, i, INF, 0);
            else if (height[i] == low) flow.add(i, t, INF, 0);
        }
        for (auto [u, v, up, down] : ramps) flow.add(v, u, up, down);
        long long cost = flow.run(s, t);
        total += (high - low) * cost;  // viz: gap
    }
    return total;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m;
    cin >> n >> m;
    vector<int> height(n + 1, -1);
    for (int i = 1; i <= n; i++) cin >> height[i];
    vector<array<int, 4>> ramps(m);
    for (auto& r : ramps) cin >> r[0] >> r[1] >> r[2] >> r[3];
    cout << cheapestDecks(n, height, ramps) << '\n';
    return 0;
}
