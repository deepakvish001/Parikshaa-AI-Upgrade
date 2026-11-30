#include <bits/stdc++.h>
using namespace std;

// 26 boxes, one per letter. Spaces are free, so they are skipped.
void countLetters(const string& s, int cnt[26]) {
    for (int i = 0; i < 26; i++) cnt[i] = 0;
    for (char c : s)
        if (c != ' ') cnt[c - 'a']++;
}

long long extraNeeded(const int have[26], const string& poster) {
    int need[26];
    countLetters(poster, need);
    long long extra = 0;
    for (int i = 0; i < 26; i++) {
        if (need[i] > have[i]) {
            extra += need[i] - have[i];  // viz: short
        }
    }
    return extra;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    string stock, line;
    getline(cin, stock);
    int have[26];
    countLetters(stock, have);  // viz: stock
    int t;
    cin >> t;
    getline(cin, line);  // eat the rest of the line with t
    string out;
    for (int k = 0; k < t; k++) {
        getline(cin, line);
        long long extra = extraNeeded(have, line);
        out += (extra == 0) ? string("YES") : "NO " + to_string(extra);  // viz: verdict
        out += '\n';
    }
    cout << out;
    return 0;
}
