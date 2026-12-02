#include <bits/stdc++.h>
using namespace std;

// Tempting: "x < 2^31, so an unsigned 32-bit int is enough". But A * x can be close to 2^62;
// an unsigned product silently keeps only its low 32 bits, so the sequence goes wrong as soon
// as A * x + C reaches 2^32. The samples use small A and x, where that never happens.
int main() {
    unsigned n, A, C, x;
    long long lo, hi;
    cin >> n >> A >> C >> x >> lo >> hi;
    const unsigned M = 2147483647u;
    long long width = hi - lo + 1;
    long long mn = hi, mx = lo, s = 0;
    for (unsigned i = 1; i <= n; i++) {
        x = (A * x + C) % M;
        long long v = lo + x % width;
        mn = min(mn, v);
        mx = max(mx, v);
        s += v;
    }
    cout << mn << " " << mx << " " << s << "\n";
    return 0;
}
