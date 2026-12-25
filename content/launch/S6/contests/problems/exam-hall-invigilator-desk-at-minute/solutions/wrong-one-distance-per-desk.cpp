#include <bits/stdc++.h>
using namespace std;

// Aisle i joins desks a[i] and b[i]. Return the possible desks in increasing order.
vector<int> possibleDesks(int n, int s, long long t, const vector<int>& a, const vector<int>& b) {
    vector<vector<int>> near(n + 1);
    for (size_t i = 0; i < a.size(); i++) {
        near[a[i]].push_back(b[i]);
        near[b[i]].push_back(a[i]);
    }
    if (t > 0 && near[s].empty()) return {};
    vector<vector<int>> best(2, vector<int>(n + 1, -1));
    best[0][s] = 0;
    vector<pair<int, int>> queue = {{s, 0}};
    for (size_t head = 0; head < queue.size(); head++) {
        auto [v, odd] = queue[head];
        int steps = best[odd][v] + 1;
        for (int u : near[v])
            if (best[1 - odd][u] < 0 && best[odd][u] < 0) {
                best[1 - odd][u] = steps;
                queue.push_back({u, 1 - odd});  // viz: reach
            }
    }
    vector<int> result;  // viz: pick
    for (int v = 1; v <= n; v++)
        if (best[t % 2][v] >= 0 && best[t % 2][v] <= t) result.push_back(v);
    return result;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m, s;
    long long t;
    cin >> n >> m >> s >> t;
    vector<int> a(m), b(m);
    for (int i = 0; i < m; i++) cin >> a[i] >> b[i];
    vector<int> desks = possibleDesks(n, s, t, a, b);
    cout << desks.size() << '\n';
    for (size_t i = 0; i < desks.size(); i++) cout << desks[i] << (i + 1 < desks.size() ? ' ' : '\n');
    return 0;
}
