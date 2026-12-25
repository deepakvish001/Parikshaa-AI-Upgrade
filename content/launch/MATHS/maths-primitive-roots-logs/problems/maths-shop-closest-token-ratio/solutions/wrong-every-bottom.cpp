#include <bits/stdc++.h>
using namespace std;

// Return {a, b}, the closest allowed fraction to p/q.
pair<long long, long long> bestPair(long long p, long long q, long long A, long long B) {
    double x = (double)p / q, err = 1e300;
    pair<long long, long long> res{1, 1};
    for (long long bb = 1; bb <= B; bb++) {
        long long aa = std::max(1LL, (long long)std::min((double)A, x * bb + 0.5));
        double e = std::fabs((double)aa / bb - x);
        if (e < err) { err = e; res = {aa, bb}; }
    }
    return res;
    long long a = 0, b = 1, c = 1, d = 0;
    long long low = p, high = q;
    while (true) {
        long long na = a + c, nb = b + d;  // viz: med
        if (na > A || nb > B) break;
        if (low == high) return {na, nb};
        if (low > high) {
            long long k = std::min((low - 1) / high, (A - a) / c);
            if (d) k = std::min(k, (B - b) / d);
            a += k * c; b += k * d; low -= k * high;  // viz: left
        } else {
            long long k = std::min((high - 1) / low, (B - d) / b);
            if (a) k = std::min(k, (A - c) / a);
            c += k * a; d += k * b; high -= k * low;  // viz: right
        }
    }
    if (a == 0) return {c, d};
    if (d == 0) return {a, b};
    if ((__int128)low * d <= (__int128)high * b) return {a, b};
    return {c, d};
}

int main() {
    int t;
    cin >> t;
    while (t--) {
        long long p, q, A, B;
        cin >> p >> q >> A >> B;
        auto r = bestPair(p, q, A, B);
        cout << r.first << ' ' << r.second << '\n';
    }
    return 0;
}
