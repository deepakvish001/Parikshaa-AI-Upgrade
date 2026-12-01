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

// Divide first, then multiply. The lcm can reach about 10^18, so it is long long.
long long lcmOf(long long a, long long b) {
    return a / gcdOf(a, b) * b;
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
        long long g = gcdOf(a, b);  // viz: gcd
        long long l = lcmOf(a, b);  // viz: lcm
        out += to_string(g) + " " + to_string(l) + "\n";  // viz: print
    }
    cout << out;
    return 0;
}
