#include <bits/stdc++.h>
using namespace std;

const long long M = 998244353;

long long inverse(long long b) {
    long long r = 1, e = M - 2;
    while (e > 0) {
        if (e & 1) r = r * b % M;
        b = b * b % M;
        e >>= 1;
    }
    return r;
}
// Return {kaju, barfi, peda}: the chance of finishing first, modulo M.
array<long long, 3> firstToFinish(long long a, long long b, long long c) {
    long long s = inverse(a + b + c);
    long long ab = inverse(a + b);
    long long ac = inverse(a + c);
    long long bc = inverse(b + c);
    long long kaju = (long long)(int)((unsigned)b * (unsigned)c) % M * s % M * (ab + ac) % M;  // viz: kaju
    long long barfi = a * c % M * s % M * (ab + bc) % M;  // viz: barfi
    long long peda = a * b % M * s % M * (ac + bc) % M;
    return {kaju, barfi, peda};
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int t;
    cin >> t;
    while (t--) {
        long long a, b, c;
        cin >> a >> b >> c;
        auto r = firstToFinish(a, b, c);
        cout << r[0] << ' ' << r[1] << ' ' << r[2] << '\n';
    }
    return 0;
}
