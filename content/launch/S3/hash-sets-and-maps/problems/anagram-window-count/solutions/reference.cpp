#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    string s, p;
    cin >> s >> p;
    int n = (int)s.size(), m = (int)p.size();
    // 26 lowercase letters: an array of 26 counts is a perfect hash map from letter to count.
    array<int, 26> need{}, have{};
    for (char ch : p) need[ch - 'a']++;
    int match = 0;   // letters whose count in the window equals their count in p
    for (int x = 0; x < 26; x++)
        if (need[x] == 0) match++;
    long long count = 0;
    int first = -1;
    for (int r = 0; r < n; r++) {
        int c = s[r] - 'a';
        if (have[c] == need[c]) match--;
        have[c]++;
        if (have[c] == need[c]) match++;   // viz: add
        if (r >= m) {
            int d = s[r - m] - 'a';   // the letter that leaves the window
            if (have[d] == need[d]) match--;
            have[d]--;
            if (have[d] == need[d]) match++;   // viz: drop
        }
        if (r >= m - 1 && match == 26) {
            count++;   // viz: hit
            if (first == -1) first = r - m + 2;
        }
    }
    printf("%lld %d\n", count, first);
    return 0;
}
