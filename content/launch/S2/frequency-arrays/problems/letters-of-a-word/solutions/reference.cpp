#include <bits/stdc++.h>
using namespace std;

// 26 boxes: box 0 is 'a', box 25 is 'z'. A letter's box is the letter minus 'a'.
vector<int> countLetters(const string& word) {
    vector<int> cnt(26, 0);
    for (int i = 0; i < (int)word.size(); i++) {
        char ch = word[i];
        int k = ch - 'a';
        cnt[k]++;  // viz: add
    }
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
