#include <bits/stdc++.h>
using namespace std;

// Mistake: turns around one step too late. After the bottom row it "bounces" back onto the bottom
// row again (and the same at the top), so the rows go 0, 1, 2, 2, 1, 0, 0, 1, ... instead of
// 0, 1, 2, 1, 0, 1, ...
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int t;
    cin >> t;
    string res;
    while (t--) {
        long long k;
        string s;
        cin >> k >> s;
        int n = (int)s.size();
        if (k == 1 || k >= n) {
            res += s + "\n";
            continue;
        }
        vector<string> rows(k);
        int r = 0, step = 1;
        for (char ch : s) {
            rows[r] += ch;
            r += step;
            if (r == k) { r = (int)k - 1; step = -1; }
            if (r < 0) { r = 0; step = 1; }
        }
        for (const string& row : rows) res += row;
        res += '\n';
    }
    cout << res;
    return 0;
}
