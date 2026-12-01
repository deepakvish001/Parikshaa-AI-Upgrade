#include <bits/stdc++.h>
using namespace std;

// Wrong: reads s[s.size()] for the last character. For a std::string that box holds the
// hidden end marker '\0', so a null character is printed instead of the last letter.
char lastChar(const string& s) {
    return s[s.size()];
}

int main() {
    int t;
    cin >> t;
    while (t--) {
        string s;
        cin >> s;
        cout << s[0] << ' ' << lastChar(s) << ' ' << s.size() << '\n';
    }
    return 0;
}
