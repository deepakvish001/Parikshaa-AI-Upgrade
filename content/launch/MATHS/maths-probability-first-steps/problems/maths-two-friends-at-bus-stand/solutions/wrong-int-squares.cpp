#include <bits/stdc++.h>
using namespace std;

long long badTwice(long long h, long long w) {
    long long tall = h > 0 ? h : 0;
    long long out = h - w > 0 ? h - w : 0;
    return (int)((unsigned)tall * (unsigned)tall) - (long long)(int)((unsigned)out * (unsigned)out);
}
// Return {p, q}: the chance that they meet, in lowest terms.
pair<long long, long long> meetChance(long long P, long long Q, long long a, long long b) {
    long long total = 2 * P * Q;
    long long lateMeena = badTwice(Q - a, P);  // viz: meena
    long long lateRavi = badTwice(P - b, Q);  // viz: ravi
    long long good = total - lateMeena - lateRavi;
    long long x = good, y = total;
    while (y) {
        long long r = x % y;
        x = y;
        y = r;
    }
    return {good / x, total / x};
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int t;
    cin >> t;
    while (t--) {
        long long P, Q, a, b;
        cin >> P >> Q >> a >> b;
        auto [p, q] = meetChance(P, Q, a, b);
        cout << p << ' ' << q << '\n';
    }
    return 0;
}
