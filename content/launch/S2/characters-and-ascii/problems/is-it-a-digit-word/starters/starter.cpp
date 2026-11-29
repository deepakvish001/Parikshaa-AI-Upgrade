#include <bits/stdc++.h>
using namespace std;

// Return true if c is one of '0'..'9'.
bool isDigitChar(char c) {
    // TODO: your code here
    return false;
}

// Return true if c is a letter, small or capital.
bool isLetterChar(char c) {
    // TODO: your code here
    return false;
}

// Return "DIGITS", "LETTERS" or "MIXED" for the word w.
string kindOf(const string& w) {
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
        string w;
        cin >> w;
        out += kindOf(w);
        out += '\n';
    }
    cout << out;
    return 0;
}
