#include <bits/stdc++.h>
using namespace std;

// Mistake: builds the value digit by digit in long long with no limit on the number of digits.
// A token of 20 or more digits overflows long long (undefined behaviour); in practice the
// value wraps around and can land inside the 32-bit range, so a huge number gets YES.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int t;
    cin >> t;
    while (t--) {
        string tok;
        cin >> tok;
        bool neg = tok[0] == '-';
        bool hasSign = neg || tok[0] == '+';
        string d = tok.substr(hasSign ? 1 : 0);
        bool ok = !d.empty();
        for (char c : d)
            if (c < '0' || c > '9') ok = false;
        if (ok && d[0] == '0' && (d.size() > 1 || hasSign)) ok = false;
        if (ok) {
            long long v = 0;
            for (char c : d) v = v * 10 + (c - '0');
            if (neg) v = -v;
            if (v < -2147483648LL || v > 2147483647LL) ok = false;
        }
        cout << (ok ? "YES" : "NO") << "\n";
    }
    return 0;
}
