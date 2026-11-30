#include <bits/stdc++.h>
using namespace std;

// Euclid: gcd(a, b) = gcd(b, a % b), and gcd(a, 0) = a.
// Named gcdOf, not gcd, so it never clashes with std::gcd.
long long gcdOf(long long a, long long b) {
    while (b != 0) {
        long long r = a % b;
        a = b;
        b = r;
    }
    return a;
}

// Divide first, then multiply: a / g is a whole number, so nothing grows past the answer.
long long lcmOf(long long a, long long b) {
    long long g = gcdOf(a, b);  // viz: gcd
    return a / g * b;           // viz: lcm
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int t;
    cin >> t;
    string out;
    while (t--) {
        long long a, b;
        cin >> a >> b;
        long long answer = lcmOf(a, b);
        out += to_string(answer);  // viz: print
        out += '\n';
    }
    cout << out;
    return 0;
}
