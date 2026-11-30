#include <bits/stdc++.h>
using namespace std;

// Wrong: the length rule is "at least 8", but this code wants MORE than 8,
// so a password of exactly 8 characters is reported as SHORT.
string checkPassword(const string& p) {
    bool up = false, low = false, dig = false, sp = false;
    for (char ch : p) {
        if (isupper((unsigned char)ch)) up = true;
        else if (islower((unsigned char)ch)) low = true;
        else if (isdigit((unsigned char)ch)) dig = true;
        else if (string("!@#$%^&*").find(ch) != string::npos) sp = true;
    }
    if (!(p.size() > 8)) return "SHORT";
    if (!up) return "NO_UPPER";
    if (!low) return "NO_LOWER";
    if (!dig) return "NO_DIGIT";
    if (!sp) return "NO_SPECIAL";
    return "STRONG";
}

int main() {
    int t;
    cin >> t;
    while (t--) {
        string p;
        cin >> p;
        cout << checkPassword(p) << '\n';
    }
    return 0;
}
