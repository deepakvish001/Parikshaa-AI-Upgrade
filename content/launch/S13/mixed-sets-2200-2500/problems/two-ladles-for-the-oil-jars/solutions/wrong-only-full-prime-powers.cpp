#include <bits/stdc++.h>
using namespace std;

long long bestLadles(int n, const vector<long long>& a) {
    vector<pair<long long, int>> primes;
    long long x = a[0];
    for (long long p = 2; p * p <= x; p++) {
        int e = 0;
        while (x % p == 0) {
            x /= p;
            e++;
        }
        if (e > 0) primes.push_back({p, e});
    }
    if (x > 1) primes.push_back({x, 1});
    long long best = 0;
    for (long long y : a) best = __gcd(best, y);
    // {g, gcd of the jars that g does not divide; 0 when there are none}
    vector<pair<long long, long long>> choices = {{1, 0}};
    for (auto [p, e] : primes) {
        vector<long long> low(e + 1, 0);
        for (long long y : a) {
            int t = 0;
            long long rest = y;
            while (t < e && rest % p == 0) {
                rest /= p;
                t++;
            }
            low[t] = __gcd(low[t], y);  // viz: jar
        }
        size_t old = choices.size();
        long long power = 1, away = 0;
        for (int t = 0; t < e; t++) {
            power *= p;
            away = __gcd(away, low[t]);
            if (t == e - 1) for (size_t i = 0; i < old; i++) choices.push_back({choices[i].first * power, __gcd(choices[i].second, away)});
        }
    }
    for (auto [g, h] : choices)
        if (h > 0) best = max(best, min(g, h));
    return best;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<long long> a(n);
    for (long long& x : a) cin >> x;
    cout << bestLadles(n, a) << '\n';
    return 0;
}
