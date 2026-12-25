#include <bits/stdc++.h>
using namespace std;

struct Tree {
    vector<int> par, top, level, weight;
    int dist(int a, int b) const {
        int i = a, j = b;
        while (top[i] != top[j]) {
            if (level[top[i]] < level[top[j]]) swap(i, j);
            i = par[top[i]];
        }
        int meet = level[i] < level[j] ? i : j;
        return weight[a] + weight[b] - 2 * weight[meet];
    }
};

// plans[i] = {a, b, x, y}. Return one number for each plan.
vector<int> doubledRoads(int n, const vector<pair<int, int>>& roads, const vector<array<int, 4>>& plans) {
    int m = roads.size();
    vector<int> head(n + 1, -1), nxt(2 * m), to(2 * m);
    for (int i = 0; i < m; i++) {
        int u = roads[i].first, v = roads[i].second;
        to[2 * i] = v; nxt[2 * i] = head[u]; head[u] = 2 * i;
        to[2 * i + 1] = u; nxt[2 * i + 1] = head[v]; head[v] = 2 * i + 1;
    }
    vector<int> tin(n + 1, 0), low(n + 1, 0), via(n + 1, -1), order = {1}, stack = {1};
    Tree t;
    t.par.assign(n + 1, 0);
    tin[1] = low[1] = 1;
    while (!stack.empty()) {
        int v = stack.back();
        int e = head[v];
        if (e >= 0) {
            head[v] = nxt[e];
            if (e == (via[v] ^ 1)) continue;
            int u = to[e];
            if (!tin[u]) {
                order.push_back(u);
                tin[u] = low[u] = order.size();
                t.par[u] = v;
                via[u] = e;
                stack.push_back(u);
            } else low[v] = std::min(low[v], tin[u]);
        } else {
            stack.pop_back();
            int p = t.par[v];
            if (p) low[p] = std::min(low[p], low[v]);
        }
    }
    vector<int> sub(n + 1, 1), heavy(n + 1, 0);
    for (int i = n - 1; i > 0; i--) {
        int v = order[i], p = t.par[v];
        sub[p] += sub[v];
        if (!heavy[p] || sub[v] > sub[heavy[p]]) heavy[p] = v;
    }
    t.top.assign(n + 1, 1);
    t.level.assign(n + 1, 0);
    t.weight.assign(n + 1, 0);
    for (int i = 1; i < n; i++) {
        int v = order[i], p = t.par[v];
        t.top[v] = heavy[p] == v ? t.top[p] : v;
        t.level[v] = t.level[p] + 1;
        t.weight[v] = t.weight[p] + (low[v] > tin[p]);  // viz: weigh
    }
    vector<int> answers;
    for (auto& [a, b, x, y] : plans) {
        int along = t.dist(a, b);
        int both = along + t.dist(x, y);
        int other = std::min(t.dist(a, x) + t.dist(b, y), t.dist(a, y) + t.dist(b, x));
        int shared = std::max(0, (both - other) / 2);
        answers.push_back(along - shared);  // viz: plan
    }
    return answers;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m, q;
    cin >> n >> m >> q;
    vector<pair<int, int>> roads(m);
    for (auto& r : roads) cin >> r.first >> r.second;
    vector<array<int, 4>> plans(q);
    for (auto& p : plans) cin >> p[0] >> p[1] >> p[2] >> p[3];
    for (int x : doubledRoads(n, roads, plans)) cout << x << '\n';
    return 0;
}
