#include <bits/stdc++.h>
using namespace std;

const long long P = 1000000007;

// Return {x, y} modulo P, or {-1, -1}.
pair<long long, long long> farmPlots(long long D, long long s, long long k) {
    long long a0 = (long long)std::sqrt((double)D);
    while (a0 * a0 > D) a0--;
    while ((a0 + 1) * (a0 + 1) <= D) a0++;
    if (a0 * a0 == D) return {-1, -1};
    long long m = 0, d = 1, a = a0;
    long long oldX = 1, x1 = a0, oldY = 0, y1 = 1, r = 0;
    while (true) {
        m = d * a - m;
        d = (D - m * m) / d;
        a = (a0 + m) / d;
        r++;  // viz: term
        if (a == 2 * a0) break;
        long long nx = (a * x1 + oldX) % P, ny = (a * y1 + oldY) % P;
        oldX = x1; x1 = nx;
        oldY = y1; y1 = ny;
    }
    long long e;
    if (s == -1) {
        if (D - a0 * a0 != 1) return {-1, -1};
        e = 2 * k - 1;
    } else {
        e = r % 2 ? 2 * k : k;
    }
    long long x = 1, y = 0;
    while (e) {
        if (e & 1) {
            long long nx = (x * x1 + D % P * y % P * y1) % P;
            y = (x * y1 + y * x1) % P;
            x = nx;
        }
        long long nx = (x1 * x1 + D % P * y1 % P * y1) % P;
        y1 = 2 * x1 * y1 % P;
        x1 = nx;
        e >>= 1;
    }
    return {x, y};
}

int main() {
    int t;
    cin >> t;
    while (t--) {
        long long D, s, k;
        cin >> D >> s >> k;
        auto res = farmPlots(D, s, k);
        if (res.first < 0) cout << -1 << '\n';
        else cout << res.first << ' ' << res.second << '\n';
    }
    return 0;
}
