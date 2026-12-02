#include <bits/stdc++.h>
using namespace std;

// The largest s with s * s <= n, exact for n up to 10^12 (and far beyond).
long long isqrt_ll(long long n) {
    long long s = (long long)sqrtl((long double)n);
    while (s > 0 && s * s > n) s--;
    while ((s + 1) * (s + 1) <= n) s++;
    return s;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int q;
    cin >> q;
    string out;
    while (q--) {
        long long n;
        cin >> n;
        // Sum of d(1..n) = number of pairs (k, m) with k * m <= n.
        // Count the pairs with k <= s and the pairs with m <= s (s = isqrt(n)),
        // then remove the s * s pairs where both are <= s, counted twice.
        long long s = isqrt_ll(n);   // viz: root
        long long half = 0;
        for (long long k = 1; k <= s; k++) half += n / k;
        long long ans = 2 * half - s * s;
        out += to_string(ans);   // viz: answer
        out += '\n';
    }
    cout << out;
    return 0;
}
