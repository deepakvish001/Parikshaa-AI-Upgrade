#include <bits/stdc++.h>
using namespace std;

// Correct but too slow: extends every start to every end with 3 counters. That is n(n + 1) / 2
// stretches, about 2 * 10^10 for n = 2 * 10^5.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    string s;
    cin >> n >> s;
    long long ans = 0;
    for (int l = 0; l < n; l++) {
        int cnt[3] = {0, 0, 0};
        for (int r = l; r < n; r++) {
            cnt[s[r] - 'a']++;
            if (cnt[0] == cnt[1] && cnt[1] == cnt[2]) ans++;
        }
    }
    cout << ans << '\n';
    return 0;
}
