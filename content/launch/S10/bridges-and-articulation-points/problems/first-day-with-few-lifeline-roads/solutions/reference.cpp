#include <bits/stdc++.h>
using namespace std;

// Return the first day at whose end at most k roads are lifelines, 0 or -1.
int fewLifelinesDay(int n, int k, const vector<pair<int, int>>& old, const vector<pair<int, int>>& plan) {
    int m = old.size();
    vector<int> head(n + 1, -1), nxt(2 * m), to(2 * m);
    for (int i = 0; i < m; i++) {
        int u = old[i].first, v = old[i].second;
        to[2 * i] = v; nxt[2 * i] = head[u]; head[u] = 2 * i;
        to[2 * i + 1] = u; nxt[2 * i + 1] = head[v]; head[v] = 2 * i + 1;
    }
    vector<int> tin(n + 1, 0), low(n + 1, 0), par(n + 1, 0), via(n + 1, -1), dep(n + 1, 0), stack = {1};
    int timer = 1;
    tin[1] = low[1] = 1;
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
                dep[u] = dep[v] + 1;
                stack.push_back(u);
            } else low[v] = std::min(low[v], tin[u]);
        } else {
            stack.pop_back();
            if (par[v]) low[par[v]] = std::min(low[par[v]], low[v]);
        }
    }
    vector<int> group(n + 1);
    int lifelines = 0;
    for (int v = 1; v <= n; v++) group[v] = v;
    for (int v = 2; v <= n; v++) {
        if (low[v] > tin[par[v]]) lifelines++;
        else group[v] = par[v];
    }
    auto top = [&](int x) {
        while (group[x] != x) x = group[x] = group[group[x]];
        return x;
    };
    if (lifelines <= k) return 0;
    for (size_t day = 0; day < plan.size(); day++) {
        int x = top(plan[day].first), y = top(plan[day].second);
        while (x != y) {
            if (dep[x] < dep[y]) swap(x, y);
            group[x] = par[x];  // viz: merge
            lifelines--;
            x = top(x);
        }
        if (lifelines <= k) return day + 1;
    }
    return -1;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m, q, k;
    cin >> n >> m >> q >> k;
    vector<pair<int, int>> old(m), plan(q);
    for (auto& r : old) cin >> r.first >> r.second;
    for (auto& r : plan) cin >> r.first >> r.second;
    cout << fewLifelinesDay(n, k, old, plan) << '\n';
    return 0;
}
