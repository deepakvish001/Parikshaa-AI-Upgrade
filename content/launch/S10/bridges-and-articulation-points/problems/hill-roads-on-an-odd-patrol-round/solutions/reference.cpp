#include <bits/stdc++.h>
using namespace std;

// Return a string with '1' or '0' for every road, in the order of the roads.
string oddRoundRoads(int n, const vector<pair<int, int>>& roads) {
    int m = roads.size();
    vector<int> head(n + 1, -1), nxt(2 * m), to(2 * m);
    for (int i = 0; i < m; i++) {
        int u = roads[i].first, v = roads[i].second;
        to[2 * i] = v; nxt[2 * i] = head[u]; head[u] = 2 * i;
        to[2 * i + 1] = u; nxt[2 * i + 1] = head[v]; head[v] = 2 * i + 1;
    }
    vector<int> tin(n + 1, 0), low(n + 1, 0), par(n + 1, 0), dep(n + 1, 0), stack, order;
    for (int root = 1; root <= n; root++) {
        if (tin[root]) continue;
        order.push_back(root);
        tin[root] = low[root] = order.size();
        stack.push_back(root);
        while (!stack.empty()) {
            int v = stack.back();
            int e = head[v];
            if (e >= 0) {
                head[v] = nxt[e];
                int u = to[e];
                if (!tin[u]) {
                    order.push_back(u);
                    tin[u] = low[u] = order.size();
                    par[u] = v;
                    dep[u] = dep[v] + 1;
                    stack.push_back(u);
                } else low[v] = std::min(low[v], tin[u]);
            } else {
                stack.pop_back();
                if (par[v]) low[par[v]] = std::min(low[par[v]], low[v]);
            }
        }
    }
    vector<int> group(n + 1, 0);
    for (int v : order) {
        int p = par[v];
        if (p) group[v] = low[v] >= tin[p] ? v : group[p];  // viz: block
    }
    vector<char> odd(n + 1, 0);
    for (auto& r : roads) {
        int a = r.first, b = r.second;
        if ((dep[a] - dep[b]) % 2 == 0) odd[group[tin[a] > tin[b] ? a : b]] = 1;  // viz: parity
    }
    string answer(m, '0');
    for (int i = 0; i < m; i++) {
        int a = roads[i].first, b = roads[i].second;
        if (odd[group[tin[a] > tin[b] ? a : b]]) answer[i] = '1';
    }
    return answer;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m;
    cin >> n >> m;
    vector<pair<int, int>> roads(m);
    for (auto& r : roads) cin >> r.first >> r.second;
    string answer = oddRoundRoads(n, roads);
    cout << std::count(answer.begin(), answer.end(), '1') << '\n';
    if (m) cout << answer << '\n';
    return 0;
}
