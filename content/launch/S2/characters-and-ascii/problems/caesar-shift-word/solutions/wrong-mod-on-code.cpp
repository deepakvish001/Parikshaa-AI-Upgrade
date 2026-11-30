#include <bits/stdc++.h>
using namespace std;

// Wrong: takes % 26 of the character code plus k, not of the position c - 'a',
// so 'a' (code 97) starts at position 97 % 26 = 19 and every letter lands in the wrong place.
string shiftWord(const string& s, int k) {
    string res = s;
    for (int i = 0; i < (int)s.size(); i++) {
        res[i] = (char)('a' + (s[i] + k) % 26);
    }
    return res;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    string s;
    int k;
    cin >> s >> k;
    cout << shiftWord(s, k) << '\n';
    return 0;
}
