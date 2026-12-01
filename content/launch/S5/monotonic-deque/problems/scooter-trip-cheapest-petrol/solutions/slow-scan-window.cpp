#include <bits/stdc++.h>
using namespace std;

// Slow idea: the right formula, but every km scans the last k pumps for the lowest price.
// O(n * k): about 5 * 10^9 steps when n = 100000 and k = 50000.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, k;
    cin >> n >> k;
    vector<long long> c(n);
    for (auto& x : c) cin >> x;
    long long total = 0;
    for (int t = 0; t < n; t++) {
        long long low = c[t];
        for (int s = max(0, t - k + 1); s < t; s++) low = min(low, c[s]);
        total += low;
    }
    cout << total << '\n';
    return 0;
}
