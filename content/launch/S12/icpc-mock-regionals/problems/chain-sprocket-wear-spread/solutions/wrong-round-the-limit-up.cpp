#include <bits/stdc++.h>
using namespace std;

long long countCogs(long long L, long long k, long long lo, long long hi) {
    vector<long long> primes;
    long long rest = L;
    for (long long p = 2; p * p <= rest; p++) {
        if (rest % p) continue;
        primes.push_back(p);
        while (rest % p == 0) rest /= p;
    }
    if (rest > 1) primes.push_back(rest);
    vector<long long> divs{1};
    for (long long p : primes) {
        size_t before = divs.size();
        for (long long power = p; L % power == 0; power *= p)
            for (size_t i = 0; i < before; i++) divs.push_back(divs[i] * power);
    }
    sort(divs.begin(), divs.end());
    vector<long long> exact;
    for (long long d : divs) exact.push_back(hi / d - (lo - 1) / d);
    for (long long p : primes)
        for (size_t i = 0; i < divs.size(); i++) {
            long long d = divs[i];
            if (L / d % p) continue;
            size_t j = lower_bound(divs.begin(), divs.end(), d * p) - divs.begin();
            exact[i] -= exact[j];  // viz: peel
        }
    long long limit = (L + k - 1) / k, total = 0;
    for (size_t i = 0; i < divs.size(); i++)
        if (divs[i] <= limit) total += exact[i];
    return total;
}

int main() {
    long long L, k, lo, hi;
    cin >> L >> k >> lo >> hi;
    cout << countCogs(L, k, lo, hi) << '\n';
    return 0;
}
