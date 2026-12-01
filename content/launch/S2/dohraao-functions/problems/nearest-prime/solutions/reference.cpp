#include <bits/stdc++.h>
using namespace std;

// 0, 1 and negative numbers are not prime. 2 is the only even prime.
// After that only odd i can divide an odd n, and we stop when i * i > n.
bool isPrime(long long n) {
    if (n < 2) return false;
    if (n % 2 == 0) return n == 2;
    for (long long i = 3; i * i <= n; i += 2) {
        if (n % i == 0) return false;
    }
    return true;
}

// If n is prime, n is the answer. Otherwise grow the distance d = 1, 2, ...
// and at each d look below first, then above: the first prime we meet is
// the closest, and on a tie the smaller one wins.
long long nearestPrime(long long n) {
    bool found = isPrime(n);  // viz: self
    if (found) return n;
    for (long long d = 1;; d++) {
        bool below = isPrime(n - d);  // viz: below
        if (below) return n - d;
        bool above = isPrime(n + d);  // viz: above
        if (above) return n + d;
    }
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
        long long answer = nearestPrime(n);
        out += to_string(answer);  // viz: print
        out += '\n';
    }
    cout << out;
    return 0;
}
