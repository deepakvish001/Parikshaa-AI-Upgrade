#include <bits/stdc++.h>
using namespace std;

// Return the gcd of a and b with Euclid's rule.
long long gcdOf(long long a, long long b) {
    // TODO: your code here
    return 1;
}

// Add the fraction p/q in lowest terms to out, as "p/q" and a newline.
// Tip: divide both sides by gcdOf(p, q).
void printLowest(long long p, long long q, string &out) {
    // TODO: your code here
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
