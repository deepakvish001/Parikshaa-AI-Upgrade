#include <bits/stdc++.h>
using namespace std;

// Return the repaired string.
string fixNotice(const string& s) {
    string letters, digits;
    for (char c : s) {
        if (c >= 'a' && c <= 'z') letters += c;
        else if (c >= 'A' && c <= 'Z') letters += char(c + 32);
        else if (c >= '0' && c <= '9') digits += c;
    }
    string out = s;
    for (size_t i = 0; i < s.size(); i++) {
        char c = s[i];
        if (c >= 'a' && c <= 'z') {
            out[i] = letters.back();  // viz: put
            letters.pop_back();
        } else if (c >= 'A' && c <= 'Z') {
            out[i] = char(letters.back() - 32);  // viz: cap
            letters.pop_back();
        } else if (c >= '0' && c <= '9') {
            out[i] = digits.back();  // viz: num
            digits.pop_back();
        }
    }
    return out;
}

int main() {
    string s;
    cin >> s;
    cout << fixNotice(s) << '\n';
    return 0;
}
