#include <bits/stdc++.h>
using namespace std;

// Return true if n is prime, false otherwise.
bool isPrime(long long n) {
    // TODO: your code here
    return false;
}

// Return the prime closest to n; on a tie, the smaller one.
// Tip: try distances d = 0, 1, 2, ... and look below before above.
long long nearestPrime(long long n) {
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
        cout << nearestPrime(n) << '\n';
    }
    return 0;
}
