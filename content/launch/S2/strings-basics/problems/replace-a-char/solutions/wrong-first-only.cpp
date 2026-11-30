#include <bits/stdc++.h>
using namespace std;

// Wrong: stops after the first x it changes, so in malayalam only the first a becomes e.
void replaceChar(string& s, char x, char y) {
    for (int i = 0; i < (int)s.size(); i++) {
        if (s[i] == x) {
            s[i] = y;
            break;
        }
    }
}

int main() {
    string s;
    char x, y;
    cin >> s >> x >> y;
    replaceChar(s, x, y);
    cout << s << '\n';
    return 0;
}
