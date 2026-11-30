#include <bits/stdc++.h>
using namespace std;

// A C++ string can change, so we change s in place: no copy is needed.
void replaceChar(string& s, char x, char y) {
    int n = (int)s.size();
    for (int i = 0; i < n; i++) {
        if (s[i] == x) {
            s[i] = y;  // viz: swap
        }
    }
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    string s;
    char x, y;
    cin >> s >> x >> y;
    replaceChar(s, x, y);
    cout << s << '\n';  // viz: done
    return 0;
}
