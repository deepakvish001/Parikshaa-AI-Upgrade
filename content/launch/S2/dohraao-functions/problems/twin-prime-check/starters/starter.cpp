#include <bits/stdc++.h>
using namespace std;

// Return true if n is prime. Remember: 1 is not prime.
bool isPrime(long long n) {
    // TODO: your code here
    return false;
}

// Return true if n and n + 2 are both prime. Tip: use isPrime twice.
bool isTwinStart(long long n) {
    // TODO: your code here
    return false;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int t;
    cin >> t;
    while (t--) {
        long long n;
        cin >> n;
        cout << (isTwinStart(n) ? "YES" : "NO") << '\n';
    }
    return 0;
}
