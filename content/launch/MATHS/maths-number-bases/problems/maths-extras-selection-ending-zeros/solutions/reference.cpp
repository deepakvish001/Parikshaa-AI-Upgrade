#include <bits/stdc++.h>
using namespace std;

long long powerInFactorial(long long x, long long p) {
    long long total = 0;
    while (x) {
        x /= p;
        total += x;
    }
    return total;
}
// Each query is {n, r, b}. Return the zero counts.
vector<long long> endingZeros(const vector<array<long long, 3>>& queries) {
    vector<long long> res;
    for (const auto& [n, r, b] : queries) {
        long long best = -1, rest = b;
        for (long long p = 2; rest > 1; p++) {
            if (p * p > rest) p = rest;
            if (rest % p != 0) continue;
            int a = 0;
            while (rest % p == 0) {
                rest /= p;
                a++;
            }
            long long e = powerInFactorial(n, p) - powerInFactorial(r, p) - powerInFactorial(n - r, p);
            best = best < 0 ? e / a : min(best, e / a);  // viz: prime
        }
        res.push_back(best);
    }
    return res;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int t;
    cin >> t;
    vector<array<long long, 3>> queries(t);
    for (auto& q : queries) cin >> q[0] >> q[1] >> q[2];
    for (long long v : endingZeros(queries)) cout << v << '\n';
    return 0;
}
