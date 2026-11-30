#include <bits/stdc++.h>
using namespace std;

// Return 26 counts: box 0 for 'a', box 1 for 'b', ..., box 25 for 'z'.
vector<int> countLetters(const string& word) {
    vector<int> cnt(26, 0);
    // TODO: your code here
    return cnt;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    string word;
    cin >> word;
    vector<int> cnt = countLetters(word);
    string out;
    for (int k = 0; k < 26; k++) {
        if (cnt[k] > 0) {
            out += char('a' + k);
            out += ' ';
            out += to_string(cnt[k]);
            out += '\n';
        }
    }
    cout << out;
    return 0;
}
