#include <bits/stdc++.h>
using namespace std;

long long floorDiv(long long x, long long y) {  // y > 0
    return x / y - (x % y < 0);
}

long long floorSum(long long n, long long m, long long a, long long b) {
    long long total = 0;
    while (n > 0) {
        total += floorDiv(a, m) * (n * (n - 1) / 2) + floorDiv(b, m) * n;  // viz: reduce
        a -= floorDiv(a, m) * m;
        b -= floorDiv(b, m) * m;
        long long high = a * n + b;
        if (high < m) break;
        n = high / m;
        b = high % m;
        swap(m, a);
    }
    return total;
}

// Return the number of lit bulbs in columns 0..n.
long long countBulbs(long long n, long long a, long long b, long long c, long long d, long long e, long long f) {
    long long p = a * f - d * c;
    long long s = b * f - e * c;
    long long cut;
    bool firstIsOneAbove;
    if (p > 0) {
        cut = min(max(-floorDiv(s, p), 0LL), n + 1);
        firstIsOneAbove = false;
    } else if (p < 0) {
        cut = min(max(floorDiv(s, -p) + 1, 0LL), n + 1);
        firstIsOneAbove = true;
    } else {
        cut = n + 1;
        firstIsOneAbove = s >= 0;
    }
    auto block = [&](long long start, long long end, bool oneAbove) -> long long {
        long long size = end - start;
        if (size <= 0) return 0;
        long long ua = a, ub = b, uc = c, la = d, lb = e, lc = f;
        if (!oneAbove) {
            swap(ua, la);
            swap(ub, lb);
            swap(uc, lc);
        }
        return floorSum(size, uc, ua, ua * start + ub) + floorSum(size, lc, -la, -(la * start + lb)) + size;
    };
    return block(0, cut, firstIsOneAbove) + block(cut, n + 1, !firstIsOneAbove);
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int T;
    cin >> T;
    while (T--) {
        long long n, a, b, c, d, e, f;
        cin >> n >> a >> b >> c >> d >> e >> f;
        cout << countBulbs(n, a, b, c, d, e, f) << '\n';
    }
    return 0;
}
