#include <bits/stdc++.h>
using namespace std;

// Return the gcd of a and b (Euclid).
long long gcdOf(long long a, long long b) {
    while (b != 0) {
        long long r = a % b;
        a = b;
        b = r;
    }
    return a;
}

// Return true if a and b are coprime (their gcd is 1).
bool areCoprime(long long a, long long b) {
    return gcdOf(a, b) == 1;
}

int main() {
    int t;
    cin >> t;
    while (t--) {
        long long a, b;
        cin >> a >> b;
        cout << (areCoprime(a, b) ? "YES" : "NO") << '\n';
    }
    return 0;
}
