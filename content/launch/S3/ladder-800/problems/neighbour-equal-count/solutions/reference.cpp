#include <bits/stdc++.h>
using namespace std;

// Walk from flag 1 (flag 0 has no left neighbour). When a flag matches the flag on its
// left, repaint it with a colour unlike both neighbours ('*' stands for it).
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int t;
    cin >> t;
    string out;
    for (int tc = 0; tc < t; tc++) {
        int n;
        string s;
        cin >> n >> s;
        int changes = 0;
        for (int i = 1; i < n; i++) {
            if (s[i] == s[i - 1]) {
                s[i] = '*';
                changes++;                                                     // viz: repaint
            }
        }
        out += to_string(changes) + "\n";                                      // viz: answer
    }
    cout << out;
    return 0;
}
