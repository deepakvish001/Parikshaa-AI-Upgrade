#include <bits/stdc++.h>
using namespace std;

long long powerIn(long long x, long long p) {
    long long total = 0;
    while (x) {
        x /= p;
        total += x;
    }
    return total;
}

long long binomialMod(int top, int r, long long mod, const vector<int>& primes) {
    if (r < 0 || r > top) return 0;
    long long value = 1 % mod;
    for (int p : primes) {
        if (p > top) break;
        long long e = powerIn(top, p) - powerIn(r, p) - powerIn(top - r, p);  // viz: prime
        for (long long i = 0; i < e; i++) value = value * p % mod;
    }
    return value;
}

// cases holds {n, s, k}. Return the answers modulo mod.
vector<long long> countLogs(const vector<array<int, 3>>& cases, long long mod) {
    int limit = 1;
    for (auto& c : cases) limit = max(limit, c[0]);
    vector<char> composite(limit + 1, 0);
    vector<int> primes;
    for (long long p = 2; p <= limit; p++) {
        if (composite[p]) continue;
        primes.push_back(p);
        for (long long x = p * p; x <= limit; x += p) composite[x] = 1;
    }
    vector<long long> answers;
    for (auto [n, s, k] : cases) {
        if (n < s || (n - s) % (k + 1)) {
            answers.push_back(0);
            continue;
        }
        int a = (n - s) / (k + 1);
        long long stay = binomialMod(n - 1, a, mod, primes);
        long long early = binomialMod(n - 1, a - 1, mod, primes);
        answers.push_back(((stay - k * early % mod) % mod + mod) % mod);  // viz: join
    }
    return answers;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int q;
    long long mod;
    cin >> q >> mod;
    vector<array<int, 3>> cases(q);
    for (auto& c : cases) cin >> c[0] >> c[1] >> c[2];
    for (long long x : countLogs(cases, mod)) cout << x << '\n';
    return 0;
}
