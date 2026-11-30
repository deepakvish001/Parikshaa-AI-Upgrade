#include <bits/stdc++.h>
using namespace std;

// The rules are checked in the order of the statement: length, then digits, then the checksum.
string checkPnr(const string& s) {
    if (s.size() != 10) return "LENGTH";
    for (char c : s) {
        if (c < '0' || c > '9') return "NOT_DIGITS";
    }
    int total = 0;
    for (int k = 0; k < 9; k++) total += s[k] - '0';
    if (total % 10 != s[9] - '0') {  // viz: sum
        return "CHECKSUM";
    }
    return "VALID";
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int t;
    cin >> t;
    string out;
    for (int k = 0; k < t; k++) {
        string s;
        cin >> s;
        string verdict = checkPnr(s);
        out += verdict;  // viz: verdict
        out += '\n';
    }
    cout << out;
    return 0;
}
