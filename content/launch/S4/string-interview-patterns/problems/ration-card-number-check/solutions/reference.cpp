#include <bits/stdc++.h>
using namespace std;

// Returns "" when tok is a valid 32-bit integer written plainly, else the reason it is not.
string whyNot(const string& tok) {
    bool hasSign = tok[0] == '+' || tok[0] == '-';
    string digits = tok.substr(hasSign ? 1 : 0);
    if (digits.empty()) return "no digit after the sign";
    for (char ch : digits)
        if (ch < '0' || ch > '9') return "a character that is not a digit";
    if (digits[0] == '0' && (digits.size() > 1 || hasSign)) return "a leading zero or a signed zero";
    // At most 10 digits from here on, so the value fits in long long without overflow.
    if (digits.size() > 10) return "more than 10 digits";
    long long value = 0;
    for (char ch : digits) value = value * 10 + (ch - '0');
    long long limit = (tok[0] == '-') ? 2147483648LL : 2147483647LL;
    if (value > limit) return "outside the 32-bit range";
    return "";
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int t;
    cin >> t;
    string out;
    for (int k = 0; k < t; k++) {
        string tok;
        cin >> tok;
        string reason = whyNot(tok);
        if (!reason.empty()) {
            out += "NO\n";  // viz: no
        } else {
            out += "YES\n";  // viz: yes
        }
    }
    cout << out;
    return 0;
}
