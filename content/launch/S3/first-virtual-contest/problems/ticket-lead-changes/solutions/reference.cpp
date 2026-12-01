#include <bits/stdc++.h>
using namespace std;

// diff = tickets of A minus tickets of B. A tie (diff = 0) keeps the old leader.
// leader is '-' until somebody leads for the first time; that first lead is not a change.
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
        int diff = 0, changes = 0;
        char leader = '-';
        for (int i = 0; i < n; i++) {
            diff += (s[i] == 'A') ? 1 : -1;
            if (diff == 0) continue;
            char ahead = diff > 0 ? 'A' : 'B';
            if (leader != '-' && ahead != leader) changes++;
            leader = ahead;                                                    // viz: lead
        }
        out += to_string(changes) + "\n";                                      // viz: answer
    }
    cout << out;
    return 0;
}
