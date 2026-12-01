#include <bits/stdc++.h>
using namespace std;

// Correct answers, but too slow: from every start it walks right with a fresh count table
// until a (k + 1)-th letter appears. When the whole string has at most k letters, every start
// walks to the end: about n^2 / 2 = 2 * 10^10 steps for n = 2 * 10^5.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, k;
    string s;
    cin >> n >> k >> s;
    int best = 0;
    for (int l = 0; l < n; l++) {
        int seen[26] = {0};
        int distinct = 0;
        for (int r = l; r < n; r++) {
            if (seen[s[r] - 'a']++ == 0) distinct++;
            if (distinct > k) break;
            best = max(best, r - l + 1);
        }
    }
    cout << best << "\n";
    return 0;
}
