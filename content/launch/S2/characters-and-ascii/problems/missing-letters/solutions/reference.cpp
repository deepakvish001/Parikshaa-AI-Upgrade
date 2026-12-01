#include <bits/stdc++.h>
using namespace std;

// seen[i] is true once the letter 'a' + i shows up in the word.
string missingLetters(const string& s) {
    bool seen[26] = {false};
    for (char c : s) seen[c - 'a'] = true;
    string res;
    for (int i = 0; i < 26; i++) {
        if (!seen[i]) {
            char letter = (char)('a' + i);
            res += letter;  // viz: miss
        }
    }
    if (res.empty()) return "NONE";
    return res;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    string s;
    cin >> s;
    cout << missingLetters(s) << '\n';
    return 0;
}
