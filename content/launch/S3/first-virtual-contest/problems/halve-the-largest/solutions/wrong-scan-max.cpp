#include <bits/stdc++.h>
using namespace std;

// Correct answers, too slow: before every coupon it scans all n prices for the highest one.
// That is n * k steps: 10^5 * 10^5 = 10^10 for the largest test.
int main() {
    int t;
    if (scanf("%d", &t) != 1) return 0;
    while (t--) {
        int n, k;
        if (scanf("%d %d", &n, &k) != 2) return 0;
        vector<long long> a(n);
        for (auto& x : a)
            if (scanf("%lld", &x) != 1) return 0;
        for (int j = 0; j < k; j++) {
            int best = 0;
            for (int i = 1; i < n; i++)
                if (a[i] > a[best]) best = i;
            a[best] /= 2;
        }
        long long total = 0;
        for (long long x : a) total += x;
        printf("%lld\n", total);
    }
    return 0;
}
