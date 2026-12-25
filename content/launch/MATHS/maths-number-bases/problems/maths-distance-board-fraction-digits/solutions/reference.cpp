#include <bits/stdc++.h>
using namespace std;

const string DIGITS = "0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ";

// p/q in base b, exactly k digits after the point, cut off and not rounded.
string boardText(long long p, long long q, int b, int k) {
    long long whole = p / q;
    string head(1, DIGITS[whole % b]);
    while (whole >= b) {
        whole /= b;
        head.insert(head.begin(), DIGITS[whole % b]);
    }
    long long r = p % q;
    string tail;
    for (int i = 0; i < k; i++) {
        r *= b;
        tail += DIGITS[r / q];  // viz: digit
        r %= q;
    }
    return head + "." + tail;
}

int main() {
    long long p, q;
    int b, k;
    cin >> p >> q >> b >> k;
    cout << boardText(p, q, b, k) << '\n';
    return 0;
}
