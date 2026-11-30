#include <bits/stdc++.h>
using namespace std;

// Correct answers, but every garland starts with memset of the 2 full arrays: 2 * 8 * 10^6 bytes
// per garland. With 10^4 garlands that is 1.6 * 10^11 bytes of clearing, even when each garland
// has only 20 flowers.
const int MAXC = 1000000;
static long long cnt[MAXC + 1], pos[MAXC + 1];

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int t;
    cin >> t;
    string out;
    while (t--) {
        memset(cnt, 0, sizeof cnt);
        memset(pos, 0, sizeof pos);
        int n;
        cin >> n;
        long long ans = 0;
        for (int j = 1; j <= n; j++) {
            int x;
            cin >> x;
            ans += cnt[x] * j - pos[x];
            cnt[x]++;
            pos[x] += j;
        }
        out += to_string(ans) + "\n";
    }
    cout << out;
    return 0;
}
