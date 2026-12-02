#include <bits/stdc++.h>
using namespace std;

// Mistake: correct, but replays every try letter by letter: the sum of all p, up to about
// 1.6 * 10^10 taps on the largest tests.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int t;
    cin >> t;
    while (t--) {
        int n, m;
        string s;
        cin >> n >> m >> s;
        vector<long long> total(26, 0);
        for (int i = 0; i <= m; i++) {
            int len = n;
            if (i < m) cin >> len;
            for (int k = 0; k < len; k++) total[s[k] - 'a']++;
        }
        for (int c = 0; c < 26; c++) cout << total[c] << (c == 25 ? '\n' : ' ');
    }
    return 0;
}
