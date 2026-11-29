#include <bits/stdc++.h>
using namespace std;

// s is a string of 1 to 18 digits, maybe with leading zeros, like "000250".
// Return "<number> <number times 2>" with no leading zeros, like "250 500".
// A string of only zeros is the number 0. Use stoll (64-bit) and to_string.
string cleanAndDouble(const string& s) {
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
        out += cleanAndDouble(s);
        out += '\n';
    }
    cout << out;
    return 0;
}
