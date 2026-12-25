#include <bits/stdc++.h>
using namespace std;

bool hasPayingLoop(int n, const vector<array<int, 3>>& flights) {
    for (const auto& f : flights)
        if (f[2] < 0) return true;
    vector<long long> low(n + 1, 0);
    for (int round = 0; round < n; round++) {
        bool changed = false;
        for (const auto& [u, v, w] : flights) {
            if (low[u] + w < low[v]) {
                low[v] = low[u] + w;  // viz: lower
                changed = true;
            }
        }
        if (!changed) return false;
    }
    return true;
}

int main() {
    int n, m;
    cin >> n >> m;
    vector<array<int, 3>> flights(m);
    for (auto& f : flights) cin >> f[0] >> f[1] >> f[2];
    cout << (hasPayingLoop(n, flights) ? "YES" : "NO") << '\n';
    return 0;
}
