#include <bits/stdc++.h>
using namespace std;

int findRoot(vector<int>& parent, int x) {
    while (parent[x] != x) x = parent[x] = parent[parent[x]];
    return x;
}

// Each road is {u, v, c, t}. Return {total, private}, or {-1, -1} if impossible.
pair<long long, int> bestPlan(int n, vector<array<int, 4>>& roads) {
    sort(roads.begin(), roads.end(), [](const array<int, 4>& a, const array<int, 4>& b) {
        return a[2] != b[2] ? a[2] < b[2] : a[3] < b[3];
    });
    vector<int> parent(n + 1);
    iota(parent.begin(), parent.end(), 0);
    long long total = 0;
    int priv = 0, groups = n;
    for (auto& r : roads) {
        int a = findRoot(parent, r[0]), b = findRoot(parent, r[1]);
        if (a != b) {  // viz: road
            parent[a] = b;
            total += r[2];
            priv += r[3];
            groups--;
        }
    }
    if (groups != 1) return {-1, -1};
    return {total, priv};
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m;
    cin >> n >> m;
    vector<array<int, 4>> roads(m);
    for (auto& r : roads) cin >> r[0] >> r[1] >> r[2] >> r[3];
    auto [total, priv] = bestPlan(n, roads);
    if (total < 0) cout << -1 << '\n';
    else cout << total << ' ' << priv << '\n';
    return 0;
}
