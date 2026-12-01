#include <bits/stdc++.h>
using namespace std;

// Correct but too slow: rebuilds the text by erasing from the string itself. Each erase shifts
// every character after it, so a log with many '#' costs O(n^2): about 10^11 byte moves when
// both logs are 4.5 * 10^5 backspaces long.
string typeOut(string s) {
    size_t i = 0;
    while (i < s.size()) {
        if (s[i] == '#') {
            if (i > 0) {
                s.erase(i - 1, 2);   // remove the letter before and the '#'
                i--;
            } else {
                s.erase(0, 1);   // '#' on an empty text: remove just the '#'
            }
        } else {
            i++;
        }
    }
    return s;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int t;
    cin >> t;
    string out;
    while (t--) {
        string a, b;
        cin >> a >> b;
        out += typeOut(a) == typeOut(b) ? "YES\n" : "NO\n";
    }
    cout << out;
    return 0;
}
