#include <bits/stdc++.h>
using namespace std;

// Keep exactly 1 flower of every block of equal neighbours in the circle: answer = n - blocks.
// Straight blocks first; the last and the first block are 1 block in the circle when they have
// the same colour, unless the whole garland is a single block.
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
        int runs = 1;
        for (int i = 1; i < n; i++) {
            if (s[i] != s[i - 1]) {
                runs++;                                                        // viz: run
            }
        }
        if (runs > 1 && s[0] == s[n - 1]) {
            runs--;                                                            // viz: wrap
        }
        out += to_string(n - runs) + "\n";                                     // viz: answer
    }
    cout << out;
    return 0;
}
