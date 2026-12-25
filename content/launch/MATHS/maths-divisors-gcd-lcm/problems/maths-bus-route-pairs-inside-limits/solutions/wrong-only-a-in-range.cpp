#include <bits/stdc++.h>
using namespace std;

// Return {number of pairs, smallest b - a}, or {0, -1}.
pair<long long, long long> routePairs(long long g, long long l, long long lo, long long hi) {
    if (l % g) return {0, -1};
    long long n = l / g;
    long long found = 0, gap = -1;
    for (long long p = 1; p * p <= n; p++) {
        if (n % p == 0) {  // viz: try
            long long q = n / p;
            long long x = p, y = q;
            while (y) {
                long long r = x % y;
                x = y; y = r;
            }
            if (x == 1 && lo <= g * p && g * p <= hi) {
                found++;
                gap = g * (q - p);
            }
        }
    }
    return {found, gap};
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    long long g, l, lo, hi;
    cin >> g >> l >> lo >> hi;
    auto [found, gap] = routePairs(g, l, lo, hi);
    cout << found << ' ' << gap << '\n';
    return 0;
}
