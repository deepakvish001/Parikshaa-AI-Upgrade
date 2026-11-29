#include <bits/stdc++.h>
using namespace std;

// Start with all n numbers. For every distinct prime p of n, remove the
// multiples of p: result = result / p * (p - 1). Each prime is used once.
long long countCoprime(long long n) {
    long long result = n;
    long long m = n;
    for (long long p = 2; p * p <= m; p++) {
        if (m % p == 0) {
            while (m % p == 0) m /= p;
            result = result / p * (p - 1);  // viz: factor
        }
    }
    if (m > 1) {
        // One prime bigger than the square root of what is left.
        result = result / m * (m - 1);  // viz: leftover
    }
    return result;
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
        long long answer = countCoprime(n);
        out += to_string(answer);  // viz: print
        out += '\n';
    }
    cout << out;
    return 0;
}
