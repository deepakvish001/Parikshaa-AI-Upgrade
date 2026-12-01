#include <bits/stdc++.h>
using namespace std;

// Mistake: checks the format well, but then asks "is the size at most 2147483647?" for both
// signs. The 32-bit range is not symmetric: -2147483648 is valid, and this says NO to it.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int t;
    cin >> t;
    while (t--) {
        string tok;
        cin >> tok;
        bool hasSign = tok[0] == '+' || tok[0] == '-';
        string d = tok.substr(hasSign ? 1 : 0);
        bool ok = !d.empty();
        for (char c : d)
            if (c < '0' || c > '9') ok = false;
        if (ok && d[0] == '0' && (d.size() > 1 || hasSign)) ok = false;
        if (ok && d.size() > 10) ok = false;
        if (ok) {
            long long v = stoll(d);
            if (v > 2147483647LL) ok = false;
        }
        cout << (ok ? "YES" : "NO") << "\n";
    }
    return 0;
}
