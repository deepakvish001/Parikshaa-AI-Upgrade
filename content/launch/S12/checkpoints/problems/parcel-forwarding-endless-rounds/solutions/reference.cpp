#include <bits/stdc++.h>
using namespace std;

vector<pair<long long, int>> factorise(long long x) {
    vector<pair<long long, int>> out;
    for (long long p = 2; p * p <= x; p += p == 2 ? 1 : 2) {
        int e = 0;
        while (x % p == 0) x /= p, e++;
        if (e) out.push_back({p, e});
    }
    if (x > 1) out.push_back({x, 1});
    return out;
}

long long powMod(long long b, long long e, long long m) {
    long long r = 1 % m;
    b %= m;
    while (e > 0) {
        if (e & 1) r = (long long)((__int128)r * b % m);
        b = (long long)((__int128)b * b % m);
        e >>= 1;
    }
    return r;
}

// Return {number of rounds, largest number of forwards before a round}.
pair<long long, long long> parcelRounds(long long n, long long k) {
    long long wait = 0;
    vector<pair<long long, long long>> groups = {{1, 1}};
    for (auto [p, e] : factorise(n)) {
        if (k % p == 0) {
            long long inside = 0, rest = k;
            while (rest % p == 0) rest /= p, inside++;
            wait = max(wait, (e + inside - 1) / inside);
            continue;
        }
        long long order = p - 1;
        for (auto [q, unused] : factorise(p - 1))
            while (order % q == 0 && powMod(k, order / q, p) == 1) order /= q;
        vector<pair<long long, long long>> steps = {{1, 1}};
        long long power = 1, size = p - 1;
        for (int j = 1; j <= e; j++) {
            power *= p;
            if (powMod(k, order, power) != 1 % power) order *= p;
            steps.push_back({size, order});  // viz: lift
            if (j < e) size *= p;
        }
        vector<pair<long long, long long>> next;
        for (auto [f, o] : groups)
            for (auto [s, r] : steps) next.push_back({f * s, o / __gcd(o, r) * r});
        groups = next;
    }
    long long loops = 0;
    for (auto [f, o] : groups) {
        loops += f / o;  // viz: add
    }
    return {loops, wait};
}

int main() {
    int t;
    cin >> t;
    while (t--) {
        long long n, k;
        cin >> n >> k;
        auto [loops, wait] = parcelRounds(n, k);
        cout << loops << ' ' << wait << '\n';
    }
    return 0;
}
