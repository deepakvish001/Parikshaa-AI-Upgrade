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

// Start AT n, not after it: if n is prime, n itself is the answer.
long long nextPrime(long long n) {
    long long candidate = n;
    while (true) {
        bool found = isPrime(candidate);  // viz: try
        if (found) return candidate;
        candidate++;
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
        long long answer = nextPrime(n);
        out += to_string(answer);  // viz: print
        out += '\n';
    }
    cout << out;
    return 0;
}
