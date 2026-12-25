#include <bits/stdc++.h>
using namespace std;

// Return the shortened string.
string writeShort(const string& s) {
    string out;
    size_t i = 0;
    while (i < s.size()) {
        size_t j = i;
        while (j < s.size() && s[j] == s[i]) j++;
        size_t length = j - i;
        out += length >= 3 ? s[i] + to_string(length) : string(length, s[i]);  // viz: block
        i = j;
    }
    return out;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    string s;
    cin >> s;
    cout << writeShort(s) << '\n';
    return 0;
}
