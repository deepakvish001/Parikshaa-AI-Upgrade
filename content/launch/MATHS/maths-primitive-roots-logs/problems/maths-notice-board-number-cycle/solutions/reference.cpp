#include <bits/stdc++.h>
using namespace std;

vector<pair<long long, int>> factors(long long n) {
    vector<pair<long long, int>> found;
    for (long long d = 2; d * d <= n; d += (d == 2 ? 1 : 2)) {
        if (n % d) continue;
        int e = 0;
        while (n % d == 0) n /= d, e++;
        found.push_back({d, e});
    }
    if (n > 1) found.push_back({n, 1});
    return found;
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

// Return {s, p} for the board that starts at 1 % m and is multiplied by a.
pair<long long, long long> noticeCycle(long long a, long long m) {
    long long s = 0, rest = 1, phi = 1;
    for (auto [q, e] : factors(m)) {
        if (a % q == 0) {
            int v = 0;
            for (long long b = a; b % q == 0; b /= q) v++;
            s = max(s, (long long)((e + v - 1) / v));
        } else {
            long long part = 1;
            for (int i = 0; i < e; i++) part *= q;
            rest *= part;
            phi *= part / q * (q - 1);
        }
    }
    long long order = phi;
    for (auto [r, e] : factors(phi)) {
        while (order % r == 0 && power(a, order / r, rest) == 1 % rest) order /= r;
    }
    return {s, order};  // viz: done
}

int main() {
    int t;
    cin >> t;
    while (t--) {
        long long a, m;
        cin >> a >> m;
        auto [s, p] = noticeCycle(a, m);
        cout << s << ' ' << p << '\n';
    }
    return 0;
}
