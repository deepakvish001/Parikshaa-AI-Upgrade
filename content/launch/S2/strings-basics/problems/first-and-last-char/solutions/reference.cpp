#include <bits/stdc++.h>
using namespace std;

// The first character is always at index 0.
char firstChar(const string& s) {
    return s[0];
}

// The last character is at index size - 1, not size.
char lastChar(const string& s) {
    int n = (int)s.size();
    return s[n - 1];
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int t;
    cin >> t;
    string out;
    while (t--) {
        string s;
        cin >> s;
        int n = (int)s.size();
        char first = firstChar(s);
        char last = lastChar(s);  // viz: ends
        out += first;  // viz: print
        out += ' ';
        out += last;
        out += ' ';
        out += to_string(n);
        out += '\n';
    }
    cout << out;
    return 0;
}
