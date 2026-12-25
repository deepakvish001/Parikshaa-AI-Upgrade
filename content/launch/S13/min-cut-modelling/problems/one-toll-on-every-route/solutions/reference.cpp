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

vector<char> visited(int n, int start, const vector<vector<int>>& ahead) {
    vector<char> seen(n + 1, 0);
    seen[start] = 1;
    vector<int> todo{start};
    while (!todo.empty()) {
        int u = todo.back();
        todo.pop_back();
        for (int v : ahead[u]) {
            if (!seen[v]) {
                seen[v] = 1;
                todo.push_back(v);
            }
        }
    }
    return seen;
}

// each road is {u, v, c}, one-way from u to v. Return the smallest cost or -1.
long long cheapestTolls(int n, const vector<array<int, 3>>& roads) {
    const long long INF = 1000000000000000LL;
    vector<vector<int>> out(n + 1), into(n + 1);
    for (auto& r : roads) {
        out[r[0]].push_back(r[1]);
        into[r[1]].push_back(r[0]);
    }
    vector<char> fromExit = visited(n, 1, out), toMarket = visited(n, n, into);
    Flow flow(n + 1);
    for (auto [u, v, c] : roads) {
        if (fromExit[u] && toMarket[v]) {
            flow.add(u, v, c, INF);  // viz: road
        }
    }
    long long answer = flow.run(1, n);
    return answer < INF ? answer : -1;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m;
    cin >> n >> m;
    vector<array<int, 3>> roads(m);
    for (auto& r : roads) cin >> r[0] >> r[1] >> r[2];
    cout << cheapestTolls(n, roads) << '\n';
    return 0;
}
