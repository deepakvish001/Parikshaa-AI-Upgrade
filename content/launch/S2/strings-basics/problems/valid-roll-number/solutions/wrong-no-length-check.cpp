#include <bits/stdc++.h>
using namespace std;

// Wrong: checks the 7 places but never the length. A longer string such as 23CS0451 is
// called VALID, and on a short string s[i] reads past the end (undefined behaviour).
bool isValidRoll(const string& s) {
    for (int i = 0; i < 7; i++) {
        char c = s[i];
        bool ok;
        if (i == 2 || i == 3) ok = (c >= 'A' && c <= 'Z');
        else ok = (c >= '0' && c <= '9');
        if (!ok) return false;
    }
    return true;
}

int main() {
    int t;
    cin >> t;
    while (t--) {
        string s;
        cin >> s;
        cout << (isValidRoll(s) ? "VALID" : "INVALID") << '\n';
    }
    return 0;
}
