#include <bits/stdc++.h>
using namespace std;

// Bug: correct but slow. From every start it walks right until a (k + 1)-th zero.
// On a string of 2 * 10^5 ones with k >= 0 every walk goes to the end: about
// n * n / 2 = 2 * 10^10 steps.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int t;
    cin >> t;
    string out;
    while (t--) {
        int n, k;
        string s;
        cin >> n >> k >> s;
        int best = 0;
        for (int l = 0; l < n; l++) {
            int zeros = 0;
            for (int r = l; r < n; r++) {
                if (s[r] == '0' && ++zeros > k) break;
                best = max(best, r - l + 1);
            }
        }
        out += to_string(best) + "\n";
    }
    cout << out;
    return 0;
}
