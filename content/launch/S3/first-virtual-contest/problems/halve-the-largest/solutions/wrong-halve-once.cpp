#include <bits/stdc++.h>
using namespace std;

// Bug: sorts once and halves the k highest prices, each one only once. But a halved price can
// still be the highest: with prices 40 and 9 and k = 2, the second coupon must go to 20 again.
int main() {
    int t;
    if (scanf("%d", &t) != 1) return 0;
    while (t--) {
        int n, k;
        if (scanf("%d %d", &n, &k) != 2) return 0;
        vector<long long> a(n);
        for (auto& x : a)
            if (scanf("%lld", &x) != 1) return 0;
        sort(a.rbegin(), a.rend());
        for (int i = 0; i < k && i < n; i++) a[i] /= 2;
        long long total = 0;
        for (long long x : a) total += x;
        printf("%lld\n", total);
    }
    return 0;
}
