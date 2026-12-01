#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    string s;
    cin >> n >> s;
    // seen: every different mirror word found so far. It stays "closed": if a word of length 3 or more
    // is in seen, the word without its first and last letter is in seen too.
    unordered_set<string> seen;
    seen.reserve(2 * n + 2);
    for (int c = 0; c < 2 * n - 1; c++) {
        // centre c: a letter (c even) or the gap between 2 letters (c odd)
        int l = c / 2;
        int r = l + c % 2;
        while (l >= 0 && r < n && s[l] == s[r]) {
            l--;
            r++;
        }
        l++;
        r--;
        // s[l..r] is the longest mirror word at this centre (none when l > r).
        // Walk inwards; once a word is already in seen, all the shorter ones inside it are too.
        while (l <= r) {
            string p = s.substr(l, r - l + 1);
            if (seen.count(p)) {
                break;   // viz: old
            }
            seen.insert(p);   // viz: new
            l++;
            r--;
        }
    }
    cout << seen.size() << '\n';
    return 0;
}
