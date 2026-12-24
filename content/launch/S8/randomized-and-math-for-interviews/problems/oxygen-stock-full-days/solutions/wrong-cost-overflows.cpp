#include <bits/stdc++.h>
using namespace std;

// Return the largest k with k*a + d*k*(k-1)/2 <= b.
long long fullDays(long long a, long long d, long long b) {
    long long lo = 0, hi = b / a;
    while (lo < hi) {
        long long mid = (lo + hi + 1) / 2;
        long long cost = (long long)((unsigned long long)mid * a + (unsigned long long)d * mid * (mid - 1) / 2);
        bool fits = cost <= b;
        if (fits) lo = mid;
        else hi = mid - 1;
    }
    return lo;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int q;
    cin >> q;
    while (q--) {
        long long a, d, b;
        cin >> a >> d >> b;
        cout << fullDays(a, d, b) << '\n';
    }
    return 0;
}
