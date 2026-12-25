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
// Count x, y, z within stock with a*x + b*y + c*z == n.
long long fenceWays(long long n, long long a, long long b, long long c, long long topX, long long topY, long long topZ) {
    long long g = std::gcd(a, b);
    long long a1 = a / g, b1 = b / g;
    long long inv = modinv(a1, b1);
    long long total = 0;
    for (long long z = 0; z <= std::min(topZ, n / c); z++) {
        long long rest = n - c * z;
        if (rest % g) continue;
        rest /= g;
        long long need = rest - b1 * topY;
        long long lo = need > 0 ? (need + a1 - 1) / a1 : 0;  // viz: low
        long long hi = std::min(topX, rest / a1);
        long long first = lo + ((rest % b1 * inv - lo) % b1 + b1) % b1;
        if (first <= hi) {
            total += (hi - first) / b1 + 1;  // viz: add
        }
    }
    return total;
}

int main() {
    int t;
    cin >> t;
    while (t--) {
        long long n, a, b, c, topX, topY, topZ;
        cin >> n >> a >> b >> c >> topX >> topY >> topZ;
        cout << fenceWays(n, a, b, c, topX, topY, topZ) << '\n';  // viz: done
    }
    return 0;
}
