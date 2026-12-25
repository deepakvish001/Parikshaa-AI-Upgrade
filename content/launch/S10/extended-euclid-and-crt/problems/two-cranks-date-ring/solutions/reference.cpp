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
// Return the least max(|x|, |y|) with a*x + b*y == d, or -1.
long long leastMinutes(long long a, long long b, long long d) {
    long long g = std::gcd(a, b);
    if (d % g) return -1;
    a /= g;
    b /= g;
    d /= g;
    long long x0 = d % b * modinv(a, b) % b;  // viz: base
    long long y0 = (d - a * x0) / b;
    long long near = (y0 - x0) / (a + b);
    if ((y0 - x0) % (a + b) < 0) near--;
    long long best = -1;
    for (long long k = near; k <= near + 1; k++) {
        long long cost = std::max(std::llabs(x0 + k * b), std::llabs(y0 - k * a));
        if (best < 0 || cost < best) best = cost;
    }
    return best;
}

int main() {
    int t;
    cin >> t;
    while (t--) {
        long long a, b, d;
        cin >> a >> b >> d;
        cout << leastMinutes(a, b, d) << '\n';  // viz: done
    }
    return 0;
}
