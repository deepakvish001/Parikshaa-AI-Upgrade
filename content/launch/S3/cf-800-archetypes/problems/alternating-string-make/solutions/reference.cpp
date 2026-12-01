#include <bits/stdc++.h>
using namespace std;

// Possible exactly when |x - y| <= 1. Start with the letter that has more copies and
// alternate; with equal counts either start works (we use 'a').
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int t;
    cin >> t;
    string out;
    while (t--) {
        int x, y;
        cin >> x >> y;
        int d = x - y;                                                         // viz: diff
        if (d > 1 || d < -1) {
            out += "NO\n";
        } else {
            char first = x >= y ? 'a' : 'b', second = x >= y ? 'b' : 'a';
            out += "YES\n";
            for (int i = 0; i < x + y; i++) out += (i % 2 == 0) ? first : second;
            out += '\n';
        }                                                                      // viz: answer
    }
    cout << out;
    return 0;
}
