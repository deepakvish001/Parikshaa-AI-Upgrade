#include <bits/stdc++.h>
using namespace std;

// clinic[i - 1] is 'C' when village i has a clinic. Return the risky villages in increasing order.
vector<int> splittingVillages(int n, const string& clinic, const vector<pair<int, int>>& roads) {
    int m = roads.size();
    vector<int> head(n + 1, -1), nxt(2 * m), to(2 * m);
    for (int i = 0; i < m; i++) {
        int u = roads[i].first, v = roads[i].second;
        to[2 * i] = v; nxt[2 * i] = head[u]; head[u] = 2 * i;
        to[2 * i + 1] = u; nxt[2 * i + 1] = head[v]; head[v] = 2 * i + 1;
    }
    vector<int> tin(n + 1, 0), low(n + 1, 0), par(n + 1, 0), top(n + 1, 0), mark(n + 1, 0);
    vector<int> parts(n + 1, 0), cut(n + 1, 0), stack;
    for (int v = 1; v <= n; v++) mark[v] = clinic[v - 1] == 'C';
    vector<int> under = mark;
    int timer = 0;
    for (int root = 1; root <= n; root++) {
        if (tin[root]) continue;
        tin[root] = low[root] = ++timer;
        top[root] = root;
        stack.push_back(root);
        while (!stack.empty()) {
            int v = stack.back();
            int e = head[v];
            if (e >= 0) {
                head[v] = nxt[e];
                int u = to[e];
                if (!tin[u]) {
                    tin[u] = low[u] = ++timer;
                    par[u] = v;
                    top[u] = root;
                    stack.push_back(u);
                } else low[v] = std::min(low[v], tin[u]);
            } else {
                stack.pop_back();
                int p = par[v];
                if (!p) continue;
                under[p] += under[v];
                low[p] = std::min(low[p], low[v]);
                if (low[v] >= tin[p] && under[v]) {
                    parts[p]++;
                    cut[p] += under[v];
                }
            }
        }
    }
    vector<int> risky;
    for (int v = 1; v <= n; v++) {
        int rest = under[top[v]] - mark[v] - cut[v];
        if (parts[v] + (rest > 0) >= 2) risky.push_back(v);  // viz: judge
    }
    return risky;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m;
    string clinic;
    cin >> n >> m >> clinic;
    vector<pair<int, int>> roads(m);
    for (auto& r : roads) cin >> r.first >> r.second;
    vector<int> risky = splittingVillages(n, clinic, roads);
    cout << risky.size() << '\n';
    for (size_t i = 0; i < risky.size(); i++) cout << (i ? " " : "") << risky[i];
    if (!risky.empty()) cout << '\n';
    return 0;
}
