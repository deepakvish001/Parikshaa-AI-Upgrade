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

// each road is {u, v, c}; each question is {u, v}. Return the answers in order.
vector<string> cordonQuestions(int n, const vector<array<int, 3>>& roads, const vector<pair<int, int>>& questions) {
    Flow flow(n + 1);
    for (auto& r : roads) flow.add(r[0], r[1], r[2], 0);
    flow.run(1, n);
    vector<vector<char>> reach(n + 1, vector<char>(n + 1, 0));
    for (int start = 1; start <= n; start++) {
        vector<char>& seen = reach[start];
        seen[start] = 1;
        vector<int> todo{start};
        while (!todo.empty()) {
            int u = todo.back();
            todo.pop_back();
            for (int e = flow.first[u]; e != -1; e = flow.nxt[e]) {
                if (flow.cap[e] > 0 && !seen[flow.to[e]]) {
                    seen[flow.to[e]] = 1;
                    todo.push_back(flow.to[e]);
                }
            }
        }
    }
    vector<string> verdict;
    for (auto [u, v] : questions) {
        bool never = reach[u][v] || reach[1][v] || reach[u][n];
        bool always = reach[1][u] && reach[v][n];
        verdict.push_back(never ? "NEVER" : always ? "ALWAYS" : "SOMETIMES");  // viz: ask
    }
    return verdict;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m, q;
    cin >> n >> m >> q;
    vector<array<int, 3>> roads(m);
    for (auto& r : roads) cin >> r[0] >> r[1] >> r[2];
    vector<pair<int, int>> questions(q);
    for (auto& [u, v] : questions) cin >> u >> v;
    for (const string& s : cordonQuestions(n, roads, questions)) cout << s << '\n';
    return 0;
}
