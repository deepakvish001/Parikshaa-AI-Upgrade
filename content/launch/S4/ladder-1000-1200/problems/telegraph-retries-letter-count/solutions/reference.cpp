#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int t;
    cin >> t;
    string out;
    while (t--) {
        int n, m;
        string s;
        cin >> n >> m >> s;
        // stop[k] = how many failed tries stop exactly after letter k (1-based).
        vector<int> stop(n + 1, 0);
        for (int i = 0; i < m; i++) {
            int k;
            cin >> k;
            stop[k] += 1;  // viz: stop
        }
        // Letter k is tapped in the final try and in every failed try with p >= k.
        // A letter can be tapped about 4 * 10^10 times in all: long long.
        vector<long long> total(26, 0);
        long long run = 1;
        for (int k = n; k >= 1; k--) {
            run += stop[k];
            total[s[k - 1] - 'a'] += run;  // viz: letter
        }
        for (int c = 0; c < 26; c++) {
            out += to_string(total[c]);
            out += (c == 25 ? '\n' : ' ');
        }
    }
    cout << out;
    return 0;
}
