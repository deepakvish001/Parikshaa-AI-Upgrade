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

// value[1..n]; each need is {u, w}: u needs w. Return the answers at places 1..n (place 0 is not used).
vector<long long> forcedPlans(int n, const vector<int>& value, const vector<pair<int, int>>& needs) {
    const long long INF = 1000000000000000LL;
    int s = 0, t = n + 1;
    Flow flow(n + 2);
    long long gains = 0;
    for (int i = 1; i <= n; i++) {
        if (value[i] > 0) {
            flow.add(s, i, value[i], 0);
            gains += value[i];
        } else if (value[i] < 0) {
            flow.add(i, t, -value[i], 0);
        }
    }
    for (auto [u, w] : needs) flow.add(u, w, INF, 0);
    long long best = gains - flow.run(s, t);
    vector<long long> saved = flow.cap, answer(n + 1, 0);
    for (int i = 1; i <= n; i++) {
        answer[i] = best - flow.run(i, t);  // viz: force
        flow.cap = saved;
    }
    return answer;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m;
    cin >> n >> m;
    vector<int> value(n + 1);
    for (int i = 1; i <= n; i++) cin >> value[i];
    vector<pair<int, int>> needs(m);
    for (auto& [u, w] : needs) cin >> u >> w;
    vector<long long> answer = forcedPlans(n, value, needs);
    for (int i = 1; i <= n; i++) cout << answer[i] << (i < n ? ' ' : '\n');
    return 0;
}
