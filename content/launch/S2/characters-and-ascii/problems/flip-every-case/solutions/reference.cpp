#include <bits/stdc++.h>
using namespace std;

// Check the group first. Only letters change; everything else comes back as it is.
char flipLetter(char c) {
    if (c >= 'a' && c <= 'z') return (char)(c - 'a' + 'A');
    if (c >= 'A' && c <= 'Z') return (char)(c - 'A' + 'a');
    return c;
}

string flipLine(const string& s) {
    string res;
    res.reserve(s.size());
    for (char c : s) {
        char d = flipLetter(c);
        res += d;  // viz: flip
    }
    return res;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    string s;
    getline(cin, s);
    cout << flipLine(s) << '\n';
    return 0;
}
