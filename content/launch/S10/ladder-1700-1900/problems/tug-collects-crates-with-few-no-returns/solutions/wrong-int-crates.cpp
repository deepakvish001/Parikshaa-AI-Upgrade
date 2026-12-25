#include <bits/stdc++.h>
using namespace std;

// Return the largest number of crates, or -1.
long long mostCrates(int n, int k, const vector<long long>& crates, const vector<int>& runways, const vector<pair<int, int>>& edges) {
    vector<vector<int>> adj(n + 1);
    for (auto [u, v] : edges) adj[u].push_back(v);
    vector<char> has(n + 1, 0);
    for (int x : runways) has[x] = 1;
    vector<int> disc(n + 1, 0), low(n + 1, 0), block(n + 1, -1), ptr(n + 1, 0), held, st;
    vector<array<long long, 11>> best;
    const long long NONE = -(1LL << 60);
    int clock = 0;
    for (int start = 1; start <= n; start++) {
        if (disc[start]) continue;
        disc[start] = low[start] = ++clock;
        held.push_back(start);
        st.push_back(start);
        while (!st.empty()) {
            int u = st.back();
            if (ptr[u] < (int)adj[u].size()) {
                int v = adj[u][ptr[u]++];
                if (!disc[v]) {
                    disc[v] = low[v] = ++clock;
                    held.push_back(v);
                    st.push_back(v);
                } else if (block[v] < 0) low[u] = std::min(low[u], disc[v]);
                continue;
            }
            st.pop_back();
            if (!st.empty()) low[st.back()] = std::min(low[st.back()], low[u]);
            if (low[u] != disc[u]) continue;
            int name = best.size();
            vector<int> members;
            while (true) {
                int x = held.back();
                held.pop_back();
                block[x] = name;
                members.push_back(x);
                if (x == u) break;
            }
            long long gain = 0, end = NONE;
            for (int x : members) {
                gain = (int)(gain + crates[x - 1]);
                if (has[x]) end = 0;
            }
            array<long long, 11> row;
            row.fill(end);
            for (int x : members)
                for (int y : adj[x])
                    if (block[y] != name)
                        for (int j = 1; j <= k; j++) row[j] = std::max(row[j], best[block[y]][j - 1]);
            for (auto& value : row) value += gain;
            best.push_back(row);  // viz: block
        }
    }
    return std::max(best[block[1]][k], -1LL);
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m, k, r;
    cin >> n >> m >> k >> r;
    vector<long long> crates(n);
    for (auto& x : crates) cin >> x;
    vector<int> runways(r);
    for (auto& x : runways) cin >> x;
    vector<pair<int, int>> edges(m);
    for (auto& e : edges) cin >> e.first >> e.second;
    cout << mostCrates(n, k, crates, runways, edges) << '\n';
    return 0;
}
