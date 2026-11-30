#include <bits/stdc++.h>
using namespace std;

// Return the first character of the word s.
char firstChar(const string& s) {
    // TODO: your code here
    return '?';
}

// Return the last character of the word s.
char lastChar(const string& s) {
    // TODO: your code here
    return '?';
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
        out += firstChar(s);
        out += ' ';
        out += lastChar(s);
        out += ' ';
        out += to_string(n);
        out += '\n';
    }
    cout << out;
    return 0;
}
