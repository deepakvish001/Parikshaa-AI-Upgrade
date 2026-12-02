#include <bits/stdc++.h>
using namespace std;

int main() {
    long long n, A, C, x, lo, hi;
    cin >> n >> A >> C >> x >> lo >> hi;
    const long long M = 2147483647LL;  // 2^31 - 1
    long long width = hi - lo + 1;     // up to 2 * 10^9 + 1: long long
    long long mn = hi, mx = lo, s = 0;
    for (long long i = 1; i <= n; i++) {
        x = (A * x + C) % M;  // A * x < 2^62, fits in a signed 64-bit integer
        long long v = lo + x % width;
        if (v < mn) mn = v;
        if (v > mx) mx = v;
        s += v;  // viz: step
    }
    cout << mn << " " << mx << " " << s << "\n";  // viz: done
    return 0;
}
