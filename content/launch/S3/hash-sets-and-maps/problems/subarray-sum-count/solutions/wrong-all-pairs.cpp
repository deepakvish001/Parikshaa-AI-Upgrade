#include <bits/stdc++.h>
using namespace std;

// Correct answers, too slow: every start l, every end r, with a running total. That is
// n * (n + 1) / 2 sums, about 5 * 10^9 for n = 10^5.
int main() {
    int n;
    long long k;
    if (scanf("%d %lld", &n, &k) != 2) return 0;
    vector<long long> a(n);
    for (auto& x : a)
        if (scanf("%lld", &x) != 1) return 0;
    long long ans = 0;
    for (int l = 0; l < n; l++) {
        long long total = 0;
        for (int r = l; r < n; r++) {
            total += a[r];
            if (total == k) ans++;
        }
    }
    printf("%lld\n", ans);
    return 0;
}
