#include <bits/stdc++.h>
using namespace std;

// Wrong: keeps s[i] when it differs from s[i + 1], for i up to n - 2,
// so the last bulb of the string is never looked at and never kept.
int main() {
    int t;
    cin >> t;
    while (t--) {
        string s;
        cin >> s;
        string kept;
        for (size_t i = 0; i + 1 < s.size(); i++) {
            if (s[i] != s[i + 1]) kept += s[i];
        }
        cout << s.size() - kept.size() << ' ' << kept << '\n';
    }
    return 0;
}
