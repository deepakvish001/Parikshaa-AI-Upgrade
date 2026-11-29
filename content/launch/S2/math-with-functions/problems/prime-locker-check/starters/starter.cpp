#include <bits/stdc++.h>
using namespace std;

// Return true if n is prime, else false.
// Tip: try i = 2, 3, 4, ... while i * i <= n (make i a long long).
bool isPrime(long long n) {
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
        cout << (isPrime(n) ? "YES" : "NO") << '\n';
    }
    return 0;
}
