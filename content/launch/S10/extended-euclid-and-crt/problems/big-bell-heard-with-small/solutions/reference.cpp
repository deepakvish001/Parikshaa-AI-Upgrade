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

long long floorDiv(long long x, long long y) {
    return x / y - (x % y < 0 ? 1 : 0);
}
// Count t in [lo, hi] with t % p == a that has a small strike within w minutes.
long long heardTogether(long long p, long long a, long long q, long long b, long long w, long long lo, long long hi) {
    if (2 * w + 1 >= q) {
        return floorDiv(hi - a, p) - floorDiv(lo - 1 - a, p);  // viz: all
    }
    long long g = std::gcd(p, q);
    long long step = q / g;
    long long every = p * step;
    long long inv = modinv(p / g, step);
    long long total = 0;
    for (long long e = -w; e <= w; e++) {
        long long diff = b + e - a;  // viz: gap
        if (diff % g == 0) {
            long long k = (diff / g % step + step) % step * inv % step;
            long long first = a + p * k;
            total += floorDiv(hi - first, every) - floorDiv(lo - 1 - first, every);  // viz: add
        }
    }
    return total;
}

int main() {
    int t;
    cin >> t;
    while (t--) {
        long long p, a, q, b, w, lo, hi;
        cin >> p >> a >> q >> b >> w >> lo >> hi;
        cout << heardTogether(p, a, q, b, w, lo, hi) << '\n';  // viz: done
    }
    return 0;
}
