#include <bits/stdc++.h>
using namespace std;

// Position 0..25, one step forward, and % 26 sends 'z' (25 + 1 = 26) back to 'a' (0).
char nextLetter(char c) {
    int pos = c - 'a';
    return (char)('a' + (pos + 1) % 26);
}

string shiftWord(const string& s) {
    string res;
    res.reserve(s.size());
    for (char c : s) {
        char d = nextLetter(c);
        res += d;  // viz: shift
    }
    return res;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    string s;
    cin >> s;
    cout << shiftWord(s) << '\n';
    return 0;
}
