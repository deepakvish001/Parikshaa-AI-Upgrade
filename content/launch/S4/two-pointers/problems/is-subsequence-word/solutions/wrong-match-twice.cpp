#include <bits/stdc++.h>
using namespace std;

// Mistake: for each letter of p it moves i to the next equal letter of s, but after a match it
// does not step past that letter. The same letter of s then serves the next letter of p too,
// so "ppp" is found in "papad" and "aa" in "a".
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int t;
    cin >> t;
    while (t--) {
        string s, p;
        cin >> s >> p;
        size_t i = 0;
        bool ok = true;
        for (char c : p) {
            while (i < s.size() && s[i] != c) i++;
            if (i == s.size()) {
                ok = false;
                break;
            }
        }
        cout << (ok ? "YES" : "NO") << '\n';
    }
    return 0;
}
