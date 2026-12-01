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

// Divide BOTH sides by the same gcd. gcd(0, q) = q, so 0/q becomes 0/1.
void printLowest(long long p, long long q, string &out) {
    long long g = gcdOf(p, q);  // viz: gcd
    out += to_string(p / g) + "/" + to_string(q / g) + "\n";  // viz: print
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int t;
    cin >> t;
    string out;
    while (t--) {
        long long p, q;
        cin >> p >> q;
        printLowest(p, q, out);
    }
    cout << out;
    return 0;
}
