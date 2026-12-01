#include <bits/stdc++.h>
using namespace std;

// Tries every substring s[i..j]: copies it, builds its reverse, compares the 2, and puts each mirror
// word into a set. Correct, but about n^2 / 2 = 8 * 10^6 substrings for n = 4000, each copied and
// reversed letter by letter (about 1300 letters on average): billions of letter steps.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    string s;
    cin >> n >> s;
    unordered_set<string> seen;
    for (int i = 0; i < n; i++) {
        for (int j = i; j < n; j++) {
            string t = s.substr(i, j - i + 1);
            string back(t.rbegin(), t.rend());
            if (t == back) seen.insert(t);
        }
    }
    cout << seen.size() << '\n';
    return 0;
}
