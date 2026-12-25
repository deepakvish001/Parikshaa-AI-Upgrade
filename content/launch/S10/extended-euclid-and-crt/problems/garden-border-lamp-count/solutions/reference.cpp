#include <bits/stdc++.h>
using namespace std;

long long modinv(long long a, long long m) {
    long long r0 = a % m, r1 = m, s0 = 1, s1 = 0;
    while (r1) {
        long long q = r0 / r1, t = r0 - q * r1;
        r0 = r1;
        r1 = t;
        t = s0 - q * s1;
        s0 = s1;
        s1 = t;
    }
    return (s0 % m + m) % m;
}
// Count x, y >= 0 with a*x + b*y == c and (x + y) % m == r.
long long borderWays(long long a, long long b, long long c, long long m, long long r) {
    long long g = std::gcd(a, b);
    if (c % g) return 0;
    a /= g;
    b /= g;
    c /= g;
    long long x0 = c % b * modinv(a, b) % b;  // viz: base
    if (a * x0 > c) return 0;
    long long y0 = (c - a * x0) / b;
    long long last = y0 / a;  // viz: range
    long long d = ((b - a) % m + m) % m;
    long long need = ((r - (x0 + y0) % m) % m + m) % m;
    long long h = std::gcd(d, m);
    if (need % h) return 0;
    long long period = m / h;
    long long k0 = need / h * modinv(d / h, period) % period;  // viz: lamp
    if (k0 > last) return 0;
    return (last - k0) / period + 1;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int t;
    cin >> t;
    while (t--) {
        long long a, b, c, m, r;
        cin >> a >> b >> c >> m >> r;
        cout << borderWays(a, b, c, m, r) << '\n';  // viz: done
    }
    return 0;
}
