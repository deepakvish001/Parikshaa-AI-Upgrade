#include <bits/stdc++.h>
using namespace std;

long long inverseOf(long long a, long long m) {
    long long old = a % m, cur = m, x = 1, y = 0;
    while (cur) {
        long long q = old / cur, r = old - q * cur, z = x - q * y;
        old = cur, cur = r, x = y, y = z;
    }
    return ((x % m) + m) % m;
}

// Return the earliest handover minute, or -1.
long long firstHandover(long long s, long long a, long long t, long long b, long long d) {
    long long g = __gcd(a, b), step = b / g;
    long long inv = step > 1 ? inverseOf(a / g, step) : 0;
    long long best = -1;
    for (long long diff = -d + ((s - t + d) % g + g) % g; diff <= d; diff += g) {
        long long need = t + diff - s;
        long long i = ((need / g % step + step) % step) * inv % step;  // viz: solve
        long long low = need > 0 ? (need + a - 1) / a : 0;
        if (i < low) i += (low - i + step - 1) / step * step;
        long long x = s + i * a;
        long long later = max(x, x - diff);
        if (best < 0 || later < best) best = later;  // viz: better
    }
    return best;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int q;
    cin >> q;
    while (q--) {
        long long s, a, t, b, d;
        cin >> s >> a >> t >> b >> d;
        cout << firstHandover(s, a, t, b, d) << '\n';
    }
    return 0;
}
