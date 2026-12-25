#include <bits/stdc++.h>
using namespace std;

// posts: villages that have a post. roads: list of {u, v}. Return {village, still exposed}.
pair<int, int> onePost(int n, const vector<int>& posts, const vector<pair<int, int>>& roads) {
    int m = roads.size();
    vector<int> head(n + 1, -1), nxt(2 * m), to(2 * m);
    for (int e = 0; e < m; e++) {
        int u = roads[e].first, v = roads[e].second;
        to[2 * e] = v; nxt[2 * e] = head[u]; head[u] = 2 * e;
        to[2 * e + 1] = u; nxt[2 * e + 1] = head[v]; head[v] = 2 * e + 1;
    }
    vector<int> tin(n + 1, 0), low(n + 1, 0), parent(n + 1, 0), via(n + 1, -1), at = head, order, st;
    int start = posts[0];
    tin[start] = low[start] = 1;
    order.push_back(start);
    st.push_back(start);
    while (!st.empty()) {
        int u = st.back();
        int a = at[u];
        if (a >= 0) {
            at[u] = nxt[a];
            int v = to[a], e = a / 2;
            if (!tin[v]) {
                order.push_back(v);
                tin[v] = low[v] = order.size();
                parent[v] = u;
                via[v] = e;
                st.push_back(v);
            } else if (e != via[u]) {
                low[u] = std::min(low[u], tin[v]);
            }
        } else {
            st.pop_back();
            if (parent[u]) low[parent[u]] = std::min(low[parent[u]], low[u]);
        }
    }
    vector<int> group(n + 1, 0), up, sz, smallest;
    for (int u : order) {
        int p = parent[u];
        if (p && low[u] <= tin[p]) {
            group[u] = group[p];
        } else {
            group[u] = up.size();
            up.push_back(p ? group[p] : 0);
            sz.push_back(0);
            smallest.push_back(u);
        }
        int c = group[u];
        sz[c]++;
        smallest[c] = std::min(smallest[c], u);
    }
    int total = up.size();
    vector<char> has(total, 0);
    for (int p : posts) has[group[p]] = 1;
    for (int c = total - 1; c > 0; c--)
        if (has[c]) has[up[c]] = 1;
    vector<int> gain(total, 0);
    int exposed = 0, top = 0;
    for (int c = 0; c < total; c++)
        if (!has[c]) {
            gain[c] = gain[up[c]] + sz[c];  // viz: group
            exposed += sz[c];
            top = std::max(top, gain[c]);
        }
    int village = n + 1;
    for (int c = 0; c < total; c++)
        if (gain[c] == top) village = std::min(village, smallest[c]);
    return {village, exposed - top};
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m, k;
    cin >> n >> m >> k;
    vector<int> posts(k);
    for (int& p : posts) cin >> p;
    vector<pair<int, int>> roads(m);
    for (auto& r : roads) cin >> r.first >> r.second;
    auto [village, left] = onePost(n, posts, roads);
    cout << village << ' ' << left << '\n';
    return 0;
}
