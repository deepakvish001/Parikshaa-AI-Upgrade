#include <bits/stdc++.h>
using namespace std;

// Adds two numbers given as digit strings (no leading zeros). Up to 30 digits: too big for long long.
string addStrings(const string& a, const string& b) {
    string r;
    int i = a.size() - 1, j = b.size() - 1, carry = 0;
    while (i >= 0 || j >= 0 || carry) {
        int d = carry;
        if (i >= 0) d += a[i--] - '0';
        if (j >= 0) d += b[j--] - '0';
        r.push_back('0' + d % 10);
        carry = d / 10;
    }
    reverse(r.begin(), r.end());
    return r;
}

// a and b are the last two numbers; the next one is forced: it must be a + b.
bool follows(const string& a, const string& b, int pos, const string& s, vector<string>& parts) {
    string c = addStrings(a, b);
    if (s.compare(pos, c.size(), c) != 0) return false;  // viz: fail
    parts.push_back(c);  // viz: next
    if (pos + (int)c.size() == (int)s.size()) return true;
    if (follows(b, c, pos + c.size(), s, parts)) return true;
    parts.pop_back();
    return false;
}

// Returns the numbers of the first split in (length of first, length of second) order, or {}.
vector<string> findSplit(const string& s) {
    int n = s.size();
    for (int l1 = 1; l1 < n; l1++) {
        // No leading zeros: a longer first number than "0" can never start with 0.
        if (l1 > 1 && s[0] == '0') break;
        for (int l2 = 1; l2 < n - l1; l2++) {
            // Bound: the third number is at least as long as the longer of the first two.
            if (max(l1, l2) > n - l1 - l2) break;
            if (l2 > 1 && s[l1] == '0') break;
            vector<string> parts = {s.substr(0, l1), s.substr(l1, l2)};  // viz: pair
            if (follows(parts[0], parts[1], l1 + l2, s, parts)) return parts;
        }
    }
    return {};
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int t;
    cin >> t;
    string out;
    while (t--) {
        string s;
        cin >> s;
        vector<string> parts = findSplit(s);
        if (parts.empty()) {
            out += "NO\n";
        } else {
            out += "YES\n";
            for (size_t i = 0; i < parts.size(); i++) {
                if (i) out += '+';
                out += parts[i];
            }
            out += '\n';
        }
    }
    cout << out;
    return 0;
}
