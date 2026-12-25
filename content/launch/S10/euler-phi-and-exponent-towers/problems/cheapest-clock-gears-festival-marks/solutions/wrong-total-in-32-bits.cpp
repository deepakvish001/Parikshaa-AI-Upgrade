#include <bits/stdc++.h>
using namespace std;

long long power(long long b, long long e, long long p) {
    long long r = 1;
    while (e > 0) {
        if (e & 1) r = r * b % p;
        b = b * b % p;
        e >>= 1;
    }
    return r;
}

// Return the smallest total price of gears that reach every target from 1, or -1.
long long cheapestGears(int p, const vector<int>& gears, const vector<int>& price, const vector<int>& targets) {
    vector<long long> primes;
    long long rest = p - 1;
    for (long long d = 2; d * d <= rest; d++) {
        if (rest % d == 0) {
            primes.push_back(d);
            while (rest % d == 0) rest /= d;
        }
    }
    if (rest > 1) primes.push_back(rest);

    long long need = 1;
    for (int t : targets) {
        if (power(t, need, p) == 1) continue;
        long long order = p - 1;
        for (long long q : primes)
            while (order % q == 0 && power(t, order / q, p) == 1) order /= q;
        need = need / __gcd(need, order) * order;
    }

    vector<long long> checks;
    for (long long q : primes) {
        if (need % q != 0) continue;
        long long full = 1, step = q;
        while (need % (full * q) == 0) full *= q;
        while ((p - 1) % (step * q) == 0) step *= q;
        checks.push_back((p - 1) / (step / full * q));
    }

    const long long INF = 1000000000000000000LL;
    int size = 1 << checks.size();
    vector<long long> cheapest(size, INF), best(size, INF);
    for (size_t i = 0; i < gears.size(); i++) {
        int mask = 0;
        for (size_t bit = 0; bit < checks.size(); bit++)
            if (power(gears[i], checks[bit], p) != 1) mask |= 1 << bit;
        cheapest[mask] = min(cheapest[mask], (long long)price[i]);  // viz: gear
    }

    best[0] = 0;
    for (int mask = 1; mask < size; mask++) {
        if (cheapest[mask] == INF) continue;
        for (int have = 0; have < size; have++)
            best[have | mask] = min(best[have | mask], best[have] + cheapest[mask]);
    }
    return best[size - 1] < INF ? (int)best[size - 1] : -1;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int p, n, m;
    cin >> p >> n >> m;
    vector<int> gears(n), price(n), targets(m);
    for (int& x : gears) cin >> x;
    for (int& x : price) cin >> x;
    for (int& x : targets) cin >> x;
    cout << cheapestGears(p, gears, price, targets) << '\n';
    return 0;
}
