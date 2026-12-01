#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m;
    cin >> n >> m;
    vector<vector<long long>> a(n, vector<long long>(m));   // a[i][j], 0-based
    for (int i = 0; i < n; i++)
        for (int j = 0; j < m; j++) cin >> a[i][j];
    long long best = 0;
    // TODO: find the largest total of a block of plots (at least 1 plot)
    cout << best << '\n';
    return 0;
}
