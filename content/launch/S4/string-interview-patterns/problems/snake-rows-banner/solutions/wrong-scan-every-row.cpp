#include <bits/stdc++.h>
using namespace std;

// Correct but too slow: for every row, it walks the whole text and keeps the characters that land
// on that row. That is O(rows * n): about 3.2 * 10^11 checks for a text of 8 * 10^5 characters on
// 4 * 10^5 rows.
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
        long long n = (long long)s.size();
        long long h = min(k, n);
        long long cycle = h > 1 ? 2 * h - 2 : 1;
        string out;
        for (long long r = 0; r < h; r++) {
            for (long long i = 0; i < n; i++) {
                long long p = i % cycle;
                long long row = p < h ? p : cycle - p;
                if (row == r) out += s[i];
            }
        }
        res += out;
        res += '\n';
    }
    cout << res;
    return 0;
}
