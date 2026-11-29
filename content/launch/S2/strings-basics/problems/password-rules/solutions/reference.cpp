#include <bits/stdc++.h>
using namespace std;

// Only these 8 symbols count as special; - _ . do not.
bool isSpecial(char ch) {
    const string specials = "!@#$%^&*";
    for (char c : specials) {
        if (c == ch) return true;
    }
    return false;
}

string checkPassword(const string& p) {
    int n = (int)p.size();
    bool hasUpper = false, hasLower = false, hasDigit = false, hasSpecial = false;
    for (char ch : p) {
        if (ch >= 'A' && ch <= 'Z') hasUpper = true;
        else if (ch >= 'a' && ch <= 'z') hasLower = true;
        else if (ch >= '0' && ch <= '9') hasDigit = true;
        else if (isSpecial(ch)) hasSpecial = true;
    }
    // The rules are checked in the fixed order, and the first one that fails is the answer.
    if (n < 8) return "SHORT";  // viz: flags
    if (!hasUpper) return "NO_UPPER";
    if (!hasLower) return "NO_LOWER";
    if (!hasDigit) return "NO_DIGIT";
    if (!hasSpecial) return "NO_SPECIAL";
    return "STRONG";
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int t;
    cin >> t;
    string out;
    while (t--) {
        string p;
        cin >> p;
        string answer = checkPassword(p);
        out += answer;  // viz: print
        out += '\n';
    }
    cout << out;
    return 0;
}
