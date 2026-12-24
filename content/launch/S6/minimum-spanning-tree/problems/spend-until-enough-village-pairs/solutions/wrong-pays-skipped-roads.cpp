#include <bits/stdc++.h>
using namespace std;

int findRoot(vector<int>& parent, int x) {
    while (parent[x] != x) x = parent[x] = parent[parent[x]];
    return x;
}

// Each road is {u, v, c} in input order. Return {roads repaired, money}, or {-1, -1}.
pair<int, long long> repairUntil(int n, long long P, vector<array<int, 3>>& roads) {
    stable_sort(roads.begin(), roads.end(), [](const array<int, 3>& a, const array<int, 3>& b) { return a[2] < b[2]; });
    vector<int> parent(n + 1), sz(n + 1, 1);
    iota(parent.begin(), parent.end(), 0);
    long long pairs = 0, spent = 0;
    int done = 0;
    for (auto& r : roads) {
        int a = findRoot(parent, r[0]), b = findRoot(parent, r[1]);
        if (a == b) spent += r[2];
        if (a != b) {  // viz: join
            pairs += (long long)sz[a] * sz[b];
            parent[a] = b;
            sz[b] += sz[a];
            done++;
            spent += r[2];
            if (pairs >= P) return {done, spent};
        }
    }
    return {-1, -1};
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m;
    long long P;
    cin >> n >> m >> P;
    vector<array<int, 3>> roads(m);
    for (auto& r : roads) cin >> r[0] >> r[1] >> r[2];
    auto [done, spent] = repairUntil(n, P, roads);
    if (done < 0) cout << -1 << '\n';
    else cout << done << ' ' << spent << '\n';
    return 0;
}
