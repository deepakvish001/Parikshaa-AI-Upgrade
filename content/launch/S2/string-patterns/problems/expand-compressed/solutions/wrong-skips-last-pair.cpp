#include <bits/stdc++.h>
using namespace std;

// Wrong: writes a pair out only when the NEXT letter arrives. The last pair has no letter
// after it, and there is no step after the loop, so its letters are never added.
string expandWord(const string& s) {
    string r;
    char cur = s[0];
    int num = 0;
    for (int i = 1; i < (int)s.size(); i++) {
        if (s[i] >= '0' && s[i] <= '9') {
            num = num * 10 + (s[i] - '0');
        } else {
            r += string(num, cur);
            cur = s[i];
            num = 0;
        }
    }
    return r;
}

int main() {
    int t;
    cin >> t;
    while (t--) {
        string s;
        cin >> s;
        cout << expandWord(s) << '\n';
    }
    return 0;
}
