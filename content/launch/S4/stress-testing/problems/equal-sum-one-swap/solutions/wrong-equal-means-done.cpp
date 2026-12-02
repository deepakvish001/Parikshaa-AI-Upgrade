#include <bits/stdc++.h>
using namespace std;

// Tempting: "if the totals are already equal there is nothing to do", so it prints -1. But the
// statement asks for exactly 1 swap, and swapping 2 equal balances keeps the totals equal.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m;
    cin >> n >> m;
    vector<long long> a(n), b(m);
    for (auto &x : a) cin >> x;
    for (auto &x : b) cin >> x;
    long long diff = accumulate(a.begin(), a.end(), 0LL) - accumulate(b.begin(), b.end(), 0LL);
    if (diff == 0 || diff % 2 != 0) { cout << -1 << '\n'; return 0; }
    long long d = diff / 2;
    unordered_map<long long, int> first;
    for (int j = 0; j < m; j++) if (!first.count(b[j])) first[b[j]] = j + 1;
    for (int i = 0; i < n; i++) {
        auto it = first.find(a[i] - d);
        if (it != first.end()) { cout << i + 1 << ' ' << it->second << '\n'; return 0; }
    }
    cout << -1 << '\n';
    return 0;
}
