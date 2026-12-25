#include <bits/stdc++.h>
using namespace std;

// drivers[1..n], closed = road numbers (1-based) in flood order, queries = {u, k}.
vector<int> lastSafe(int n, const vector<int>& drivers, const vector<pair<int, int>>& roads,
                     const vector<int>& closed, const vector<pair<int, int>>& queries) {
    int d = closed.size();
    vector<int> parent(n + 1, 0), sz(n + 1, 1), joined(n + 1, 0);
    vector<vector<int>> times(n + 1, vector<int>(1, d)), sums(n + 1);
    for (int i = 0; i <= n; i++) sums[i].push_back(drivers[i]);
    auto join = [&](int road, int t) {
        int a = roads[road].first, b = roads[road].second;
        while (parent[a]) a = parent[a];
        while (parent[b]) b = parent[b];
        if (a == b) return;
        if (sz[a] < sz[b]) swap(a, b);
        parent[b] = a;
        sz[a] += sz[b];
        int total = sums[a].back() + sums[b].back();  // viz: join
        joined[b] = sums[a].size();
        times[a].push_back(t);
        sums[a].push_back(total);
    };
    vector<char> flooded(roads.size(), 0);
    for (int r : closed) flooded[r - 1] = 1;
    for (int i = 0; i < (int)roads.size(); i++)
        if (!flooded[i]) join(i, d);
    for (int t = d - 1; t >= 0; t--) join(closed[t] - 1, t);
    vector<int> answers;
    for (auto [u, k] : queries) {
        int start = 0, result = -1;
        while (u) {
            int at = max<int>(start, lower_bound(sums[u].begin(), sums[u].end(), k) - sums[u].begin());
            if (at < (int)sums[u].size()) {
                result = times[u][at];
                break;
            }
            start = joined[u];
            u = parent[u];
        }
        answers.push_back(result);
    }
    return answers;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m, d, q;
    cin >> n >> m >> d >> q;
    vector<int> drivers(n + 1, 0), closed(d);
    vector<pair<int, int>> roads(m), queries(q);
    for (int i = 1; i <= n; i++) cin >> drivers[i];
    for (auto& r : roads) cin >> r.first >> r.second;
    for (int& r : closed) cin >> r;
    for (auto& x : queries) cin >> x.first >> x.second;
    for (int a : lastSafe(n, drivers, roads, closed, queries)) cout << a << '\n';
    return 0;
}
