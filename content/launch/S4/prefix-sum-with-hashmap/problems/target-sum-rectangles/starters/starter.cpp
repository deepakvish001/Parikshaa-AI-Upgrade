#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m;
    long long k;
    cin >> n >> m >> k;
    vector<vector<long long>> g(n, vector<long long>(m));   // g[row][col], 0-based
    for (auto &row : g)
        for (auto &v : row) cin >> v;
    long long ans = 0;
    // TODO: count the blocks whose total profit is k
    cout << ans << "\n";
    return 0;
}
