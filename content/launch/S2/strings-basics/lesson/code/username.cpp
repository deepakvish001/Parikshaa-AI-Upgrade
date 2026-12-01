#include <bits/stdc++.h>
using namespace std;

// 3 to 12 characters; the first is a lowercase letter;
// every other one is a lowercase letter or a digit.
bool validName(const string& s) {
    int n = s.size();
    if (n < 3 || n > 12) return false;
    if (!(s[0] >= 'a' && s[0] <= 'z')) return false;
    for (int i = 1; i < n; i++) {
        char c = s[i];
        bool ok = (c >= 'a' && c <= 'z') || (c >= '0' && c <= '9');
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
        cout << s << ' ' << (validName(s) ? "YES" : "NO") << '\n';
    }
    return 0;
}
