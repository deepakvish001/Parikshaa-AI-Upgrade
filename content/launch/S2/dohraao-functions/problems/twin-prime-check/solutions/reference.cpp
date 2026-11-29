#include <bits/stdc++.h>
using namespace std;

bool isPrime(long long n) {
    // 0 and 1 are not prime.
    if (n < 2) {
        return false;  // viz: small
    }
    // 2 is the only even prime.
    if (n % 2 == 0) {
        return n == 2;  // viz: even
    }
    // Try odd divisors while i * i <= n.
    for (long long i = 3; i * i <= n; i += 2) {
        if (n % i == 0) {
            return false;  // viz: divisor
        }
    }
    return true;  // viz: prime
}

// If n is not prime, isPrime(n + 2) is never called.
bool isTwinStart(long long n) {
    return isPrime(n) && isPrime(n + 2);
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
        string answer = isTwinStart(n) ? "YES" : "NO";
        out += answer;  // viz: print
        out += '\n';
    }
    cout << out;
    return 0;
}
