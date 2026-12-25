#include <bits/stdc++.h>
using namespace std;

long long mostCash(int n, int c, const vector<array<int, 3>>& roads) {
    const long long top = 1000000000000000000LL;
    vector<long long> best(n + 1, -1);
    best[1] = c;
    for (int turn = 0; turn < 3 * n; turn++) {
        bool changed = false;
        for (auto& [u, v, w] : roads) {
            if (best[u] < 0) continue;
            long long cash = best[u] == top ? top : best[u] + w;  // viz: try
            if (cash < 0) continue;
            if (cash > best[v]) {
                best[v] = turn >= n ? top : cash;
                changed = true;
            }
        }
        if (!changed) break;
    }
    for (long long x : best)
        if (x == top) return -2;
    return best[n];
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m, c;
    cin >> n >> m >> c;
    vector<array<int, 3>> roads(m);
    for (auto& e : roads) cin >> e[0] >> e[1] >> e[2];
    cout << mostCash(n, c, roads) << '\n';
    return 0;
}
