#include <bits/stdc++.h>
using namespace std;

// Wrong: isPrime has no "n < 2" check and the loop starts at p = 1, so
// 1 * 1 = 1 is counted as if 1 had three divisors. Every answer is 1 too big.
bool isPrime(long long n) {
    for (long long i = 2; i * i <= n; i++) {
        if (n % i == 0) return false;
    }
    return true;
}

long long countThreeDivisors(long long n) {
    long long count = 0;
    for (long long p = 1; p * p <= n; p++) {
        if (isPrime(p)) count++;
    }
    return count;
}

int main() {
    int t;
    cin >> t;
    while (t--) {
        long long n;
        cin >> n;
        cout << countThreeDivisors(n) << '\n';
    }
    return 0;
}
