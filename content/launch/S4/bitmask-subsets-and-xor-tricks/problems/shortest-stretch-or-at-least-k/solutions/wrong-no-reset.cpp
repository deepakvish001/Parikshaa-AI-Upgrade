#include <bits/stdc++.h>
using namespace std;

// Bug: the bit counts are declared once, outside the loop over campers, and never cleared. The
// days left in the last window of one camper still count for the next one, so a bit can look
// shared when it is not, days are dropped too early and the stretch comes out too short.
int cnt[30];

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int t;
    cin >> t;
    string out;
    while (t--) {
        int n, k;
        cin >> n >> k;
        vector<int> a(n);
        for (int i = 0; i < n; i++) cin >> a[i];
        int cur = 0, l = 0, best = -1;
        for (int r = 0; r < n; r++) {
            for (int b = 0; b < 30; b++)
                if (a[r] >> b & 1) cnt[b]++;
            cur |= a[r];
            while (l < r) {
                int lost = 0;
                for (int b = 0; b < 30; b++)
                    if ((a[l] >> b & 1) && cnt[b] == 1) lost |= 1 << b;
                if ((cur ^ lost) < k) break;
                for (int b = 0; b < 30; b++)
                    if (a[l] >> b & 1) cnt[b]--;
                cur ^= lost;
                l++;
            }
            if (cur >= k && (best == -1 || r - l + 1 < best)) best = r - l + 1;
        }
        out += to_string(best);
        out += '\n';
    }
    cout << out;
    return 0;
}
