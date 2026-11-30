#include <bits/stdc++.h>
using namespace std;

// True if n is prime. Checks divisors only up to sqrt(n).
bool isPrime(long long n) {
    if (n < 2) return false;
    for (long long i = 2; i * i <= n; i++) {
        if (n % i == 0) return false;
    }
    return true;
}

int main() {
    long long tests[] = {1, 2, 9, 29, 97, 1000000007};
    for (long long n : tests) cout << n << (isPrime(n) ? " prime" : " not prime") << '\n';
    return 0;
}
