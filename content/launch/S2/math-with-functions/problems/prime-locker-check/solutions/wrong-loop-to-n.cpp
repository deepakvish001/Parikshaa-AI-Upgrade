#include <bits/stdc++.h>
using namespace std;

// Wrong: tries every i from 2 to n - 1. Correct, but for a prime near 10^9 it does
// about a billion divisions for one locker, so 50 big primes take far too long.
bool isPrime(long long n) {
    if (n < 2) return false;
    for (long long i = 2; i < n; i++) {
        if (n % i == 0) return false;
    }
    return true;
}

int main() {
    int t;
    cin >> t;
    while (t--) {
        long long n;
        cin >> n;
        cout << (isPrime(n) ? "YES" : "NO") << '\n';
    }
    return 0;
}
