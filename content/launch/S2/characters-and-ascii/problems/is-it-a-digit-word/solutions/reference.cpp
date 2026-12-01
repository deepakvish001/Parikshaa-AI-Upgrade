#include <bits/stdc++.h>
using namespace std;

bool isDigitChar(char c) {
    return c >= '0' && c <= '9';
}

// Both groups are letters: 'a'..'z' and 'A'..'Z'.
bool isLetterChar(char c) {
    return (c >= 'a' && c <= 'z') || (c >= 'A' && c <= 'Z');
}

// Count both kinds over the WHOLE word, then decide.
string kindOf(const string& w) {
    int digits = 0, letters = 0;
    for (char c : w) {
        if (isDigitChar(c)) digits++;
        else if (isLetterChar(c)) letters++;
    }
    int n = w.size();  // viz: count
    if (digits == n) return "DIGITS";
    if (letters == n) return "LETTERS";
    return "MIXED";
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
        string kind = kindOf(w);
        out += kind;  // viz: print
        out += '\n';
    }
    cout << out;
    return 0;
}
