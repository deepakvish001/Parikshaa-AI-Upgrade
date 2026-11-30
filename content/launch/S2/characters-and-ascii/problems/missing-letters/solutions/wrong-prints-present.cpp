#include <bits/stdc++.h>
using namespace std;

// Wrong: the test is the wrong way round, so it prints the letters that DO appear.
string missingLetters(const string& s) {
    bool seen[26] = {false};
    for (char c : s) seen[c - 'a'] = true;
    string res;
    for (int i = 0; i < 26; i++) {
        if (seen[i]) res += (char)('a' + i);
    }
    if (res.empty()) return "NONE";
    return res;
}

int main() {
    string s;
    cin >> s;
    cout << missingLetters(s) << '\n';
    return 0;
}
