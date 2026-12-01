#include <bits/stdc++.h>
using namespace std;

// Euclid: gcd(a, b) = gcd(b, a % b), and gcd(a, 0) = a.
long long gcdOf(long long a, long long b) {
    while (b != 0) {
        long long r = a % b;
        a = b;
        b = r;  // viz: step
    }
    return a;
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
        long long side = gcdOf(a, b);
        // Divide first: a / side tiles along one wall, b / side along the other.
        long long count = (a / side) * (b / side);
        out += to_string(side) + " " + to_string(count);  // viz: print
        out += '\n';
    }
    cout << out;
    return 0;
}
