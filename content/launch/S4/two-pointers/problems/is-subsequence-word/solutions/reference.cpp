#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int t;
    cin >> t;
    string out;
    while (t--) {
        string s, p;
        cin >> s >> p;
        // i walks the sign s, j walks the word p. A letter of s is used at most once:
        // i moves on every step, j only when s[i] is the letter p needs next.
        size_t i = 0, j = 0;
        while (i < s.size() && j < p.size()) {
            if (s[i] == p[j]) {
                j++;  // viz: match
            }
            i++;
        }
        string verdict = (j == p.size()) ? "YES" : "NO";  // viz: verdict
        out += verdict;
        out += '\n';
    }
    cout << out;
    return 0;
}
