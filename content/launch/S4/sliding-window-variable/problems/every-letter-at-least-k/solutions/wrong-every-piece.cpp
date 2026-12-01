#include <bits/stdc++.h>
using namespace std;

// Correct but too slow: tries every piece s[l..r] and checks all 26 counts each time.
// That is about 26 * n^2 / 2 = 1.3 * 10^11 steps for n = 10^5.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, k;
    string s;
    cin >> n >> k >> s;
    int best = 0;
    for (int l = 0; l < n; l++) {
        int cnt[26] = {0};
        for (int r = l; r < n; r++) {
            cnt[s[r] - 'a']++;
            bool ok = true;
            for (int c = 0; c < 26; c++)
                if (cnt[c] > 0 && cnt[c] < k) { ok = false; break; }
            if (ok) best = max(best, r - l + 1);
        }
    }
    cout << best << '\n';
    return 0;
}
