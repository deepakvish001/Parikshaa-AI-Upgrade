#include <bits/stdc++.h>
using namespace std;

// Return the i-th character of s as a string, counting from 1,
// or "OUT" if there is no i-th character.
string nthChar(const string& s, int i) {
    // TODO: your code here
    return "";
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    string s;
    int q;
    cin >> s >> q;
    string out;
    while (q--) {
        int i;
        cin >> i;
        out += nthChar(s, i);
        out += '\n';
    }
    cout << out;
    return 0;
}
