#include <bits/stdc++.h>
using namespace std;

// Return the number of hooks of a wheel of size m that get at least one cloth.
long long usedHooks(long long m, const vector<long long>& steps) {
    vector<long long> primes, divisors{1};
    long long rest = m;
    for (long long d = 2; d * d <= rest; d++) {
        if (rest % d) continue;
        primes.push_back(d);
        while (rest % d == 0) rest /= d;
    }
    if (rest > 1) primes.push_back(rest);
    for (long long p : primes) {
        size_t old = divisors.size();
        for (size_t i = 0; i < divisors.size(); i++) {
            long long x = divisors[i];
            if (i < old && x % p == 0) continue;
            if (m % (x * p) == 0) divisors.push_back(x * p);
        }
    }
    sort(divisors.begin(), divisors.end());
    vector<char> marked(divisors.size(), 0);
    auto at = [&](long long v) { return lower_bound(divisors.begin(), divisors.end(), v) - divisors.begin(); };
    for (long long s : steps) {
        long long cut = __gcd((long long)(int)s, m);
        marked[at(cut < 0 ? -cut : cut)] = 1;
    }
    long long total = 0;
    for (size_t i = 0; i < divisors.size(); i++) {
        long long g = divisors[i];
        for (long long p : primes)
            if (g % p == 0 && marked[at(g / p)]) marked[i] = 1;
        if (!marked[i]) continue;
        long long size = m / g;
        for (long long p : primes)
            if (size % p == 0) size -= size / p;
        total += size;  // viz: add
    }
    return total;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    long long m;
    int n;
    cin >> m >> n;
    vector<long long> steps(n);
    for (auto& s : steps) cin >> s;
    cout << usedHooks(m, steps) << '\n';
    return 0;
}
