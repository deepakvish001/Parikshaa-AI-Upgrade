#include <bits/stdc++.h>
using namespace std;

long long cheapestYards(int n, const vector<pair<int, int>>& lanes, const vector<vector<long long>>& yard) {
    vector<int> near(n, 0);
    for (auto [a, b] : lanes) {
        near[a - 1] |= 1 << (b - 1);
        near[b - 1] |= 1 << (a - 1);
    }
    int size = 1 << n;
    vector<long long> best(size, LLONG_MAX);
    best[0] = 0;
    for (int mask = 0; mask < size - 1; mask++) {
        long long base = best[mask];  // viz: place
        for (int v = 0; v < n; v++) {
            if (mask >> v & 1) continue;
            long long total = base + yard[v][__builtin_popcount(near[v] & mask)];
            best[mask | (1 << v)] = min(best[mask | (1 << v)], total);
        }
    }
    return best[size - 1];
}

int main() {
    int n, m;
    cin >> n >> m;
    vector<pair<int, int>> lanes(m);
    vector<int> deg(n, 0);
    for (auto& [a, b] : lanes) {
        cin >> a >> b;
        deg[a - 1]++;
        deg[b - 1]++;
    }
    vector<vector<long long>> yard(n);
    for (int v = 0; v < n; v++) {
        yard[v].resize(deg[v] + 1);
        for (auto& x : yard[v]) cin >> x;
    }
    cout << cheapestYards(n, lanes, yard) << '\n';
    return 0;
}
