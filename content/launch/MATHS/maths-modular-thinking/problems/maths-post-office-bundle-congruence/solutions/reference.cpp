#include <bits/stdc++.h>
using namespace std;

// Return {count of x in lo..hi with a*x % m == b, smallest such x or -1}.
pair<long long, long long> solveBundles(long long a, long long b, long long m, long long lo, long long hi) {
    long long oldR = a % m, r = m, oldS = 1, s = 0;
    while (r) {
        long long q = oldR / r;
        long long nextR = oldR - q * r;  // viz: gcd
        oldR = r;
        r = nextR;
        long long nextS = oldS - q * s;
        oldS = s;
        s = nextS;
    }
    long long g = oldR;
    if (b % g != 0) return {0, -1};
    long long step = m / g;
    long long x0 = (b / g) * (((oldS % step) + step) % step) % step;
    long long first = lo + ((x0 - lo) % step + step) % step;
    if (first > hi) return {0, -1};
    return {(hi - first) / step + 1, first};
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int t;
    cin >> t;
    while (t--) {
        long long a, b, m, lo, hi;
        cin >> a >> b >> m >> lo >> hi;
        auto [amount, first] = solveBundles(a, b, m, lo, hi);
        cout << amount << ' ' << first << '\n';
    }
    return 0;
}
