#include <bits/stdc++.h>
using namespace std;

const long long MOD = 1000000007LL;

static long long plane(long long p, long long q, long long r) {
    r = ((r % MOD) + MOD) % MOD;
    return ((p % MOD) * (q % MOD) % MOD - r * r % MOD + MOD) % MOD;
}

// points[i] = {x, y, z}. Return the sum of squared areas over all pairs, modulo 10^9 + 7.
long long sheetTotal(const vector<array<int, 3>>& points) {
    long long xx = 0, yy = 0, zz = 0, xy = 0, xz = 0, yz = 0;
    for (const auto& p : points) {
        long long x = p[0], y = p[1], z = p[2];
        xx += x * x, yy += y * y, zz += z * z;
        xy += x * y, xz += x * z, yz += y * z;  // viz: cable
    }
    return (plane(xx, yy, xy) + plane(xx, zz, xz) + plane(yy, zz, yz)) % MOD;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<array<int, 3>> points(n);
    for (auto& p : points) cin >> p[0] >> p[1] >> p[2];
    cout << sheetTotal(points) << '\n';
    return 0;
}
