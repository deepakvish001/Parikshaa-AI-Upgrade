#include <bits/stdc++.h>
using namespace std;

// Return how many i in 1..n have gcd(i, n) == 1.
long long countCoprime(long long n) {
    // TODO: your code here
    return 0;
}

// Return how many pairs i < j <= n have gcd(i, j) == 1.
// Tip: fix the bigger number j and use countCoprime.
long long countPairs(long long n) {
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
        cout << countPairs(n) << '\n';
    }
    return 0;
}
