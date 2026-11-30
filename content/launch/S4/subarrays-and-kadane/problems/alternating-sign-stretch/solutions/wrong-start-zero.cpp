#include <bits/stdc++.h>
using namespace std;

// Bug: starts the best score at 0, as if an empty block were allowed. When every block has a
// negative score (one card -7, or cards -9 -5 -4) it prints 0.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<long long> a(n);
    for (auto &x : a) cin >> x;
    long long plus = a[0], minus = LLONG_MIN, best = 0;
    best = max(best, plus);
    for (int i = 1; i < n; i++) {
        long long newPlus = a[i] + max(minus, 0LL);
        minus = plus - a[i];
        plus = newPlus;
        best = max({best, plus, minus});
    }
    cout << best << '\n';
    return 0;
}
