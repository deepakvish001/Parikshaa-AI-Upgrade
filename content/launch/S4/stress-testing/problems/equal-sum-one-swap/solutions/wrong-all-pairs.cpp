#include <bits/stdc++.h>
using namespace std;

// Correct but too slow: tries every pair (i, j). With 10^5 balances in each branch and no
// working pair (or only the last one), that is 10^10 checks.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m;
    cin >> n >> m;
    vector<long long> a(n), b(m);
    for (auto &x : a) cin >> x;
    for (auto &x : b) cin >> x;
    long long diff = accumulate(a.begin(), a.end(), 0LL) - accumulate(b.begin(), b.end(), 0LL);
    if (diff % 2 != 0) { cout << -1 << '\n'; return 0; }
    long long d = diff / 2;
    for (int i = 0; i < n; i++)
        for (int j = 0; j < m; j++)
            if (a[i] - b[j] == d) { cout << i + 1 << ' ' << j + 1 << '\n'; return 0; }
    cout << -1 << '\n';
    return 0;
}
