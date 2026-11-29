#include <bits/stdc++.h>
using namespace std;

bool isPrime(long long n) {
    if (n < 2) return false;
    for (long long i = 2; i * i <= n; i++) {
        if (n % i == 0) return false;
    }
    return true;
}

// Wrong: at each distance it looks above before below, so on a tie the
// larger prime wins. For 4 it prints 5, but 3 and 5 are both 1 away.
long long nearestPrime(long long n) {
    if (isPrime(n)) return n;
    for (long long d = 1;; d++) {
        if (isPrime(n + d)) return n + d;
        if (isPrime(n - d)) return n - d;
    }
}

int main() {
    int t;
    cin >> t;
    while (t--) {
        long long n;
        cin >> n;
        cout << nearestPrime(n) << '\n';
    }
    return 0;
}
