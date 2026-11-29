#include <bits/stdc++.h>
using namespace std;

bool isDigitChar(char c) { return c >= '0' && c <= '9'; }

bool isUpperChar(char c) { return c >= 'A' && c <= 'Z'; }

// Rule 1 first: exactly 7 characters. Only then is it safe to read s[0] to s[6].
bool isValidRoll(const string& s) {
    int n = (int)s.size();
    if (n != 7) {
        return false;  // viz: length
    }
    for (int i = 0; i < 7; i++) {
        char c = s[i];
        bool ok;
        if (i == 2 || i == 3) ok = isUpperChar(c);
        else ok = isDigitChar(c);
        if (!ok) {
            return false;  // viz: bad
        }
    }
    return true;  // viz: good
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
        string answer = isValidRoll(s) ? "VALID" : "INVALID";
        out += answer;  // viz: print
        out += '\n';
    }
    cout << out;
    return 0;
}
