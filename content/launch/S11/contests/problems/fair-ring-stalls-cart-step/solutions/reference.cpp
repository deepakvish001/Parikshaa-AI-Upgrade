#include <bits/stdc++.h>
using namespace std;

long long goodSteps(long long n, long long limit, long long m) {
    vector<long long> primes, divisors = {1};
    long long rest = n;
    for (long long p = 2; rest > 1; p++) {
        if (p * p > rest) p = rest;
        if (rest % p != 0) continue;
        primes.push_back(p);
        size_t base = divisors.size();
        long long power = 1;
        while (rest % p == 0) {
            rest /= p;
            power *= p;
            for (size_t i = 0; i < base; i++) divisors.push_back(divisors[i] * power);
        }
    }
    sort(divisors.begin(), divisors.end());
    vector<long long> exact;
    for (long long d : divisors) exact.push_back(limit / d);
    for (long long p : primes) {
        for (size_t i = 0; i < divisors.size(); i++) {
            long long d = divisors[i];
            if (n / d % p == 0) {
                size_t j = lower_bound(divisors.begin(), divisors.end(), d * p) - divisors.begin();
                exact[i] -= exact[j];  // viz: take
            }
        }
    }
    long long total = 0;
    for (size_t i = 0; i < divisors.size(); i++)
        if (n / divisors[i] >= m) total += exact[i];
    return total;
}

int main() {
    long long n, limit, m;
    cin >> n >> limit >> m;
    cout << goodSteps(n, limit, m) << '\n';
    return 0;
}
