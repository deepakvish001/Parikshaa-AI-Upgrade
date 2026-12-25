#include <bits/stdc++.h>
using namespace std;

// links holds {u, v, d}, queries holds {u, v, k}. Return one range for each question.
vector<int> smallestRange(int n, const vector<int>& radar, vector<array<int, 3>> links, const vector<array<int, 3>>& queries) {
    vector<int> par(n + 1), when(n + 1, INT_MAX), sz(n + 1, 1);
    vector<vector<int>> times(n + 1, {0}), counts(n + 1, {0});
    for (int i = 1; i <= n; i++) {
        par[i] = i;
        counts[i][0] = radar[i - 1];
    }
    std::sort(links.begin(), links.end(), [](const array<int, 3>& a, const array<int, 3>& b) { return a[2] < b[2]; });
    for (auto [u, v, d] : links) {
        while (par[u] != u) u = par[u];
        while (par[v] != v) v = par[v];
        if (u == v) continue;
        if (sz[u] < sz[v]) std::swap(u, v);
        par[v] = u;
        when[v] = d;
        sz[u] += sz[v];
        times[u].push_back(d);
        counts[u].push_back(counts[u].back() + counts[v].back());
    }
    vector<int> answers;
    for (auto [x, y, k] : queries) {
        int low = 0, result = -1;
        while (x != y) {
            if (when[x] > when[y]) std::swap(x, y);
            if (when[x] == INT_MAX) {
                low = -1;
                break;
            }
            low = std::max(low, when[x]);
            x = par[x];
        }
        while (low >= 0) {
            auto& have = counts[x];
            if (have.back() >= k) {
                result = std::max(low, times[x][std::lower_bound(have.begin(), have.end(), k) - have.begin()]);
                break;
            }
            if (when[x] == INT_MAX) break;
            low = std::max(low, when[x]);
            x = par[x];
        }
        answers.push_back(result);  // viz: ask
    }
    return answers;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m, q;
    cin >> n >> m >> q;
    vector<int> radar(n);
    for (auto& x : radar) cin >> x;
    vector<array<int, 3>> links(m), queries(q);
    for (auto& e : links) cin >> e[0] >> e[1] >> e[2];
    for (auto& e : queries) cin >> e[0] >> e[1] >> e[2];
    for (int x : smallestRange(n, radar, links, queries)) cout << x << '\n';
    return 0;
}
