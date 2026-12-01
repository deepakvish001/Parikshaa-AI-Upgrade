#include <bits/stdc++.h>
using namespace std;

// Wrong: checks s[0..9] for digits before checking the length. On a string shorter than 10,
// s[i] reads past the end (undefined behaviour); on a long string with an early letter it says
// NOT_DIGITS instead of LENGTH.
string checkPnr(const string& s) {
    for (int i = 0; i < 10; i++) {
        if (!isdigit((unsigned char)s[i])) return "NOT_DIGITS";
    }
    if (s.size() != 10) return "LENGTH";
    int total = 0;
    for (int k = 0; k < 9; k++) total += s[k] - '0';
    if (total % 10 != s[9] - '0') return "CHECKSUM";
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
        out += checkPnr(s) + '\n';
    }
    cout << out;
    return 0;
}
