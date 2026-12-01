#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    string s;
    int k;
    cin >> s >> k;
    int n = s.size();
    // isv[c - 'a'] is 1 for a, e, i, o, u and 0 for every other letter (y is not a vowel here).
    int isv[26] = {0};
    for (char c : string("aeiou")) isv[c - 'a'] = 1;
    // cnt = vowels in the current piece.
    int cnt = 0;
    for (int i = 0; i < k; i++) {
        cnt += isv[s[i] - 'a'];  // viz: build
    }
    // The first piece starts at position 1 (1-based).
    int best = cnt;
    int start = 1;  // viz: first
    // Slide: letter i comes in, letter i - k leaves (0-based). The piece now starts at i - k + 2.
    for (int i = k; i < n; i++) {
        cnt += isv[s[i] - 'a'] - isv[s[i - k] - 'a'];  // viz: slide
        if (cnt > best) {  // strictly more: on a tie the earlier start stays
            best = cnt;
            start = i - k + 2;  // viz: better
        }
    }
    cout << best << " " << start << "\n";
    return 0;
}
