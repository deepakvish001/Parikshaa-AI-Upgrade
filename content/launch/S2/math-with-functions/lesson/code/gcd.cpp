#include <bits/stdc++.h>
using namespace std;

// Euclid: gcd(a, b) = gcd(b, a % b), and gcd(a, 0) = a.
long long gcdOf(long long a, long long b) {
    while (b != 0) {
        long long r = a % b;
        a = b;
        b = r;
    }
    return a;
}

int main() {
    cout << gcdOf(84, 36) << '\n';
    cout << gcdOf(17, 5) << '\n';
    cout << gcdOf(0, 9) << '\n';
    cout << gcdOf(1000000000000LL, 750000000000LL) << '\n';
    return 0;
}
