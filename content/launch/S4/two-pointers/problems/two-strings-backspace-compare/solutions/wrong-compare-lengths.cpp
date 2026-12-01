#include <bits/stdc++.h>
using namespace std;

// Bug: works out how long each final text is, but compares only the 2 lengths, not the letters.
// "ac" and "ab" have the same length and are still different texts.
int finalLength(const string& s) {
    int len = 0;
    for (char c : s) {
        if (c == '#') {
            if (len > 0) len--;
        } else {
            len++;
        }
    }
    return len;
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
        out += finalLength(a) == finalLength(b) ? "YES\n" : "NO\n";
    }
    cout << out;
    return 0;
}
