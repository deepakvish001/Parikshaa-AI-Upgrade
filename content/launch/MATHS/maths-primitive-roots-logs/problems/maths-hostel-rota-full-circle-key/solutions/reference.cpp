#include <bits/stdc++.h>
using namespace std;

vector<long long> primesOf(long long n) {
    vector<long long> found;
    for (long long d = 2; d * d <= n; d += (d == 2 ? 1 : 2)) {
        if (n % d) continue;
        found.push_back(d);
        while (n % d == 0) n /= d;
    }
    if (n > 1) found.push_back(n);
    return found;
}

long long totient(long long n) {
    long long result = n;
    for (long long q : primesOf(n)) result -= result / q;
    return result;
}

long long power(long long b, long long e, long long m) {
    long long r = 1 % m;
    b %= m;
    while (e > 0) {
        if (e & 1) r = r * b % m;
        b = b * b % m;
        e >>= 1;
    }
    return r;
}

// Return {-1}, or {number of full keys, first full key from x}.
vector<long long> rotaKey(long long m, long long x) {
    vector<long long> ps = primesOf(m);
    bool cyclic = m == 2 || m == 4 || (ps.size() == 1 && ps[0] > 2) || (ps.size() == 2 && ps[0] == 2 && m % 4 != 0);
    if (!cyclic) return {-1};
    long long n = totient(m);
    vector<long long> qs = primesOf(n);
    long long g = x;
    while (true) {
        bool full = __gcd(g, m) == 1;
        for (size_t i = 0; full && i < qs.size(); i++) full = power(g, n / qs[i], m) != 1;
        if (full) break;
        g = g + 1 < m ? g + 1 : 1;
    }
    return {totient(n), g};  // viz: done
}

int main() {
    int t;
    cin >> t;
    while (t--) {
        long long m, x;
        cin >> m >> x;
        vector<long long> res = rotaKey(m, x);
        for (size_t i = 0; i < res.size(); i++) cout << (i ? " " : "") << res[i];
        cout << '\n';
    }
    return 0;
}
