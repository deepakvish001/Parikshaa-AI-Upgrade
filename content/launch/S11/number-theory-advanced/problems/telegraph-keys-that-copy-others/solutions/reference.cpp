#include <bits/stdc++.h>
using namespace std;

// Return the number of ordered pairs (i, j), i != j, where key i can copy key j.
long long countCopies(long long p, const vector<long long>& keys) {
    vector<long long> primes;
    long long rest = p - 1;
    for (long long q = 2; q * q <= rest; q++) {
        if (rest % q) continue;
        primes.push_back(q);
        while (rest % q == 0) rest /= q;
    }
    if (rest > 1) primes.push_back(rest);
    auto power = [p](long long b, long long e) {
        long long r = 1;
        for (; e; e >>= 1, b = b * b % p)
            if (e & 1) r = r * b % p;
        return r;
    };
    map<long long, long long> howMany;
    for (long long key : keys) {
        long long order = p - 1;
        for (long long q : primes)
            while (order % q == 0 && power(key, order / q) == 1) order /= q;
        howMany[order]++;  // viz: order
    }
    long long total = 0;
    for (auto& big : howMany) {
        long long inside = 0;
        for (auto& small : howMany)
            if (big.first % small.first == 0) inside += small.second;
        total += big.second * inside;
    }
    return total - (long long)keys.size();
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    long long p;
    int n;
    cin >> p >> n;
    vector<long long> keys(n);
    for (auto& k : keys) cin >> k;
    cout << countCopies(p, keys) << '\n';
    return 0;
}
