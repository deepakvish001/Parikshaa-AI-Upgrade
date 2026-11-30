#include <bits/stdc++.h>
using namespace std;

// Correct answers, but too slow: every group adds x to each of its stops one by one. With
// 9 * 10^4 groups that each ride about 10^5 stops, that is about 9 * 10^9 additions.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m;
    cin >> n >> m;
    vector<long long> load(n + 1, 0);
    for (int j = 0; j < m; j++) {
        int l, r;
        long long x;
        cin >> l >> r >> x;
        for (int i = l; i <= r; i++) load[i] += x;
    }
    for (int i = 1; i <= n; i++) cout << load[i] << (i == n ? '\n' : ' ');
    return 0;
}
