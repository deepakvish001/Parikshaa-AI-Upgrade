#include <bits/stdc++.h>
using namespace std;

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

// one y with y*y = d (mod p); d is a non-zero square and p is odd
long long squareRoot(long long d, long long p) {
    long long q = p - 1, s = 0;
    while (q % 2 == 0) q /= 2, s++;
    long long z = 2;
    while (power(z, (p - 1) / 2, p) != p - 1) z++;
    long long order = s, c = power(z, q, p), t = power(d, q, p), r = power(d, (q + 1) / 2, p);
    while (t != 1) {
        long long i = 0, u = t;
        while (u != 1) u = u * u % p, i++;
        long long g = power(c, 1LL << (order - i - 1), p);
        order = i;
        c = g * g % p;
        t = t * c % p;
        r = r * g % p;
    }
    return r;
}

// Return {-1} if every token wins, else {count, tokens in increasing order}.
vector<long long> freeTokens(long long a, long long b, long long c, long long p) {
    vector<long long> roots;
    if (a == 0 && b == 0 && c == 0) return {-1};
    if (p == 2) {
        for (long long x = 0; x < 2; x++)
            if ((a * x + b * x + c) % 2 == 0) roots.push_back(x);
    } else if (a == 0) {
        if (b != 0) roots.push_back((p - c) * power(b, p - 2, p) % p);
    } else {
        long long d = (b * b % p - 4 * (a * c % p) % p + p) % p;
        long long half = power(2 * a, p - 2, p);
        if (d == 0) {
            roots.push_back((p - b) * half % p);
        } else if (power(d, (p - 1) / 2, p) == 1) {
            long long r = squareRoot(d, p);
            roots.push_back((r - b + p) % p * half % p);
            roots.push_back((2 * p - r - b) % p * half % p);
            sort(roots.begin(), roots.end());
        }
    }
    roots.insert(roots.begin(), (long long)roots.size());
    return roots;  // viz: done
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int t;
    cin >> t;
    while (t--) {
        long long a, b, c, p;
        cin >> a >> b >> c >> p;
        vector<long long> res = freeTokens(a, b, c, p);
        for (size_t i = 0; i < res.size(); i++) cout << (i ? " " : "") << res[i];
        cout << '\n';
    }
    return 0;
}
