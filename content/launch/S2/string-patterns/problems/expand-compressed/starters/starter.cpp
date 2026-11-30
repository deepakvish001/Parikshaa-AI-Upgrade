#include <bits/stdc++.h>
using namespace std;

// s is pairs of a small letter and a number of 1 or 2 digits, like "r3g12".
// Return the long word: each letter written as many times as its number says.
string expandWord(const string& s) {
    // TODO: your code here
    return "";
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
        out += expandWord(s);
        out += '\n';
    }
    cout << out;
    return 0;
}
