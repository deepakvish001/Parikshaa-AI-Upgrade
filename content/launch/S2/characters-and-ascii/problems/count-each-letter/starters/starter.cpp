#include <bits/stdc++.h>
using namespace std;

// Return 26 counts: box 0 for 'a', box 1 for 'b', ..., box 25 for 'z'.
vector<int> countLetters(const string& s) {
    vector<int> cnt(26, 0);
    // TODO: your code here
    return cnt;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    string s;
    cin >> s;
    vector<int> cnt = countLetters(s);
    string out;
    for (int i = 0; i < 26; i++) {
        if (cnt[i] > 0) {
            out += (char)('a' + i);
            out += ' ';
            out += to_string(cnt[i]);
            out += '\n';
        }
    }
    cout << out;
    return 0;
}
