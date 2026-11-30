#include <bits/stdc++.h>
using namespace std;

// 0 and 1 are not prime. Otherwise try divisors only while i * i <= n.
bool isPrime(long long n) {
    if (n < 2) return false;
    for (long long i = 2; i * i <= n; i++) {
        if (n % i == 0) return false;
    }
    return true;
}

// A number has exactly 3 divisors only when it is p * p for a prime p
// (its divisors are 1, p and p * p). So count the primes p with p * p <= n.
long long countThreeDivisors(long long n) {
    long long count = 0;
    for (long long p = 2; p * p <= n; p++) {
        if (isPrime(p)) {
            count++;  // viz: found
        }
    }
    return count;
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
        long long answer = countThreeDivisors(n);
        out += to_string(answer);  // viz: print
        out += '\n';
    }
    cout << out;
    return 0;
}
