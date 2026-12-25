#include <bits/stdc++.h>
using namespace std;

// Return the total number of once-only marks over the clocks a = 0 .. m-1.
long long leadTotal(long long m) {
    vector<pair<long long, int>> primes;
    long long rest = m;
    for (long long p = 2; p * p <= rest; p += (p == 2 ? 1 : 2)) {
        if (rest % p != 0) continue;
        int e = 0;
        while (rest % p == 0) rest /= p, e++;
        primes.push_back({p, e});
    }
    if (rest > m) primes.push_back({rest, 1});
    long long total = 0;
    for (int t = 0; t <= 40; t++) {
        long long good = 1;
        for (auto& [p, e] : primes) {
            long long power = 1;
            for (int i = 0; i < e; i++) power *= p;
            long long units = power - power / p;
            if (t == 0) {
                good *= units;
            } else {
                long long step = 1;
                for (int i = 0; i < (e + t - 1) / t; i++) step *= p;
                good *= units + power / step;
            }
        }
        total += m - good;  // viz: round
        if (good == m) break;
    }
    return total;
}

int main() {
    int q;
    cin >> q;
    while (q--) {
        long long m;
        cin >> m;
        cout << leadTotal(m) << '\n';
    }
    return 0;
}
