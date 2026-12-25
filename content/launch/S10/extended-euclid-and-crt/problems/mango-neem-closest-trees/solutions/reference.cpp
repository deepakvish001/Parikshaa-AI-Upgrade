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
// Return {d, x}: the smallest distance, then the smallest mango position with it.
pair<long long, long long> closestTrees(long long p, long long r1, long long q, long long r2) {
    long long g = std::gcd(p, q);
    long long e = ((r2 - r1) % g + g) % g;
    long long d = std::min(e, g - e);  // viz: gap
    long long step = q / g;
    long long every = p * step;
    long long inv = modinv(p / g, step);
    long long best = -1;
    for (long long delta : {d, -d}) {
        long long want = r2 - delta - r1;  // viz: try
        if (want % g) continue;
        long long x = r1 + p * ((want / g % step + step) % step * inv % step);
        if (x + delta < 0) x += every;
        if (best < 0 || x < best) {
            best = x;  // viz: keep
        }
    }
    return {d, best};
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int t;
    cin >> t;
    while (t--) {
        long long p, r1, q, r2;
        cin >> p >> r1 >> q >> r2;
        auto [d, x] = closestTrees(p, r1, q, r2);
        cout << d << ' ' << x << '\n';  // viz: done
    }
    return 0;
}
