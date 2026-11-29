#include <bits/stdc++.h>
using namespace std;

// How many i in 1..n have gcd(i, n) == 1: result / p * (p - 1) for every distinct prime p.
long long countCoprime(long long n) {
    long long result = n;
    long long m = n;
    for (long long p = 2; p * p <= m; p++) {
        if (m % p == 0) {
            while (m % p == 0) m /= p;
            result = result / p * (p - 1);
        }
    }
    if (m > 1) result = result / m * (m - 1);
    return result;
}

// Fix the bigger number j. Its partners are the i < j with gcd(i, j) == 1,
// and for j >= 2 that is exactly countCoprime(j). j = 1 has no smaller partner.
long long countPairs(long long n) {
    long long total = 0;
    for (long long j = 2; j <= n; j++) {
        long long part = countCoprime(j);
        total += part;  // viz: add
    }
    return total;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int t;
    cin >> t;
    string out;
    while (t--) {
        long long n;
        cin >> n;
        long long answer = countPairs(n);
        out += to_string(answer);  // viz: print
        out += '\n';
    }
    cout << out;
    return 0;
}
