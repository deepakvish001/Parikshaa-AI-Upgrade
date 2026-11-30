#include <bits/stdc++.h>
using namespace std;

// True if n is prime. Divisors come in pairs, so we only try i while i * i <= n.
// i is long long, so i * i never overflows.
bool isPrime(long long n) {
    if (n < 2) {
        return false;  // viz: small
    }
    for (long long i = 2; i * i <= n; i++) {
        if (n % i == 0) {
            return false;  // viz: divisor
        }
    }
    return true;  // viz: prime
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
        string answer = isPrime(n) ? "YES" : "NO";
        out += answer;  // viz: print
        out += '\n';
    }
    cout << out;
    return 0;
}
