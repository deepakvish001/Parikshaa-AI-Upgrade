#include <bits/stdc++.h>
using namespace std;

// Return how many k in 1..n have gcd(k, n) == 1.
// Tip: find the distinct primes of n with a p * p <= m loop.
long long countCoprime(long long n) {
    // TODO: your code here
    return 0;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int t;
    cin >> t;
    while (t--) {
        long long n;
        cin >> n;
        cout << countCoprime(n) << '\n';
    }
    return 0;
}
