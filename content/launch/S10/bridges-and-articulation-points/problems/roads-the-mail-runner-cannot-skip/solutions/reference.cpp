#include <bits/stdc++.h>
using namespace std;

// roads[i] is road i + 1. Return the compulsory road numbers in walking order, or {-1}.
vector<int> mustCross(int n, int s, int t, const vector<pair<int, int>>& roads) {
    int m = roads.size();
    vector<int> head(n + 1, -1), nxt(2 * m), to(2 * m);
    for (int i = 0; i < m; i++) {
        int u = roads[i].first, v = roads[i].second;
        to[2 * i] = v; nxt[2 * i] = head[u]; head[u] = 2 * i;
        to[2 * i + 1] = u; nxt[2 * i + 1] = head[v]; head[v] = 2 * i + 1;
    }
    vector<int> tin(n + 1, 0), low(n + 1, 0), par(n + 1, 0), via(n + 1, -1), stack = {s};
    int timer = 1;
    tin[s] = low[s] = 1;
    while (!stack.empty()) {
        int v = stack.back();
        int e = head[v];
        if (e >= 0) {
            head[v] = nxt[e];
            if (e == (via[v] ^ 1)) continue;
            int u = to[e];
            if (!tin[u]) {
                tin[u] = low[u] = ++timer;
                par[u] = v;
                via[u] = e;
                stack.push_back(u);
            } else low[v] = std::min(low[v], tin[u]);
        } else {
            stack.pop_back();
            if (par[v]) low[par[v]] = std::min(low[par[v]], low[v]);
        }
    }
    if (!tin[t]) return {-1};
    vector<int> found;
    for (int v = t; v != s; v = par[v])
        if (low[v] > tin[par[v]]) found.push_back(via[v] / 2 + 1);  // viz: check
    reverse(found.begin(), found.end());
    return found;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m, s, t;
    cin >> n >> m >> s >> t;
    vector<pair<int, int>> roads(m);
    for (auto& r : roads) cin >> r.first >> r.second;
    vector<int> found = mustCross(n, s, t, roads);
    if (found.size() == 1 && found[0] == -1) cout << -1 << '\n';
    else {
        cout << found.size() << '\n';
        for (size_t i = 0; i < found.size(); i++) cout << (i ? " " : "") << found[i];
        if (!found.empty()) cout << '\n';
    }
    return 0;
}
