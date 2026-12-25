#include <bits/stdc++.h>
using namespace std;

// roads: list of {u, v}. Return one count for every road.
vector<int> newLifelines(int n, const vector<pair<int, int>>& roads) {
    mt19937_64 rnd(987654321);
    int m = roads.size();
    vector<int> head(n + 1, -1), nxt(2 * m), to(2 * m);
    for (int e = 0; e < m; e++) {
        int u = roads[e].first, v = roads[e].second;
        to[2 * e] = v; nxt[2 * e] = head[u]; head[u] = 2 * e;
        to[2 * e + 1] = u; nxt[2 * e + 1] = head[v]; head[v] = 2 * e + 1;
    }
    vector<int> tin(n + 1, 0), parent(n + 1, 0), via(n + 1, -1), at = head, order, st;
    vector<unsigned long long> acc(n + 1, 0), val(m, 0);
    for (int root = 1; root <= n; root++) {
        if (tin[root]) continue;
        order.push_back(root);
        tin[root] = order.size();
        st.push_back(root);
        while (!st.empty()) {
            int u = st.back();
            int a = at[u];
            if (a < 0) { st.pop_back(); continue; }
            at[u] = nxt[a];
            int v = to[a], e = a / 2;
            if (!tin[v]) {
                order.push_back(v);
                tin[v] = order.size();
                parent[v] = u;
                via[v] = e;
                st.push_back(v);
            } else if (e != via[u] && tin[v] < tin[u]) {
                val[e] = rnd();
                acc[u] ^= val[e];
                acc[v] ^= val[e];
            }
        }
    }
    for (int i = n - 1; i >= 0; i--) {
        int u = order[i];
        if (parent[u]) {
            val[via[u]] = acc[u];
            acc[parent[u]] ^= acc[u];
        }
    }
    vector<unsigned long long> sorted = val;
    sort(sorted.begin(), sorted.end());
    vector<int> out(m, 0);
    for (int i = 0; i < m; i++) {
        auto range = equal_range(sorted.begin(), sorted.end(), val[i]);
        out[i] = val[i] ? (int)(range.second - range.first) - 1 : 0;  // viz: road
    }
    return out;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m;
    cin >> n >> m;
    vector<pair<int, int>> roads(m);
    for (auto& r : roads) cin >> r.first >> r.second;
    vector<int> out = newLifelines(n, roads);
    for (int i = 0; i < m; i++) cout << out[i] << " \n"[i + 1 == m];
    return 0;
}
