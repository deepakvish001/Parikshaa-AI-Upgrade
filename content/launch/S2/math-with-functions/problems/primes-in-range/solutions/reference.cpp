#include <bits/stdc++.h>
using namespace std;

// True if n is prime. Checks divisors only while i * i <= n.
bool isPrime(long long n) {
    if (n < 2) return false;  // 1 is not prime
    for (long long i = 2; i * i <= n; i++) {
        if (n % i == 0) return false;
    }
    return true;
}

// Both ends are included: the loop goes up to r itself.
long long countPrimes(long long l, long long r) {
    long long count = 0;
    for (long long k = l; k <= r; k++) {
        if (isPrime(k)) {
            count++;  // viz: found
        }
    }
    return count;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    long long l, r;
    cin >> l >> r;
    long long answer = countPrimes(l, r);
    cout << answer << '\n';  // viz: print
    return 0;
}
