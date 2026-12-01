#include <bits/stdc++.h>
using namespace std;

// Bug: counts the very first lead as a change too ("from nobody to A").
// The statement counts only a switch from one counter to the other: on sample 1 it
// prints 2 1 2 instead of 1 0 1.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int t;
    cin >> t;
    string out;
    while (t--) {
        int n;
        string s;
        cin >> n >> s;
        int diff = 0, changes = 0;
        char leader = '-';
        for (int i = 0; i < n; i++) {
            diff += (s[i] == 'A') ? 1 : -1;
            if (diff == 0) continue;
            char ahead = diff > 0 ? 'A' : 'B';
            if (ahead != leader) changes++;
            leader = ahead;
        }
        out += to_string(changes) + "\n";
    }
    cout << out;
    return 0;
}
