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

bool oneDial(long long m, long long a, long long diff, long long& r, long long& period) {
    long long g = std::gcd(a, m);
    if (diff % g) return false;
    period = m / g;
    r = diff / g % period * modinv(a / g, period) % period;
    return true;
}
// Return the first tick k >= 0 with both hands on their marks, or -1.
long long firstTick(long long m, long long a, long long s, long long u, long long n, long long b, long long t, long long v) {
    long long r1, m1, r2, m2;
    if (!oneDial(m, a, (u - s + m) % m, r1, m1)) return -1;  // viz: left
    if (!oneDial(n, b, (v - t + n) % n, r2, m2)) return -1;  // viz: right
    long long g = std::gcd(m1, m2);
    if ((r2 - r1) % g) return -1;
    long long step = m2 / g;
    long long k = ((r2 - r1) / g % step + step) % step * modinv(m1 / g, step) % step;  // viz: join
    return r1 + m1 * k;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int cases;
    cin >> cases;
    while (cases--) {
        long long m, a, s, u, n, b, t, v;
        cin >> m >> a >> s >> u >> n >> b >> t >> v;
        cout << firstTick(m, a, s, u, n, b, t, v) << '\n';  // viz: done
    }
    return 0;
}
