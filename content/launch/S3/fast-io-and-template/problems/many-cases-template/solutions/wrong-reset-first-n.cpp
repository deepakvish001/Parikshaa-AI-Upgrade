#include <bits/stdc++.h>
using namespace std;

// Resets after each garland, but clears cnt[1..n] and pos[1..n], as if the kinds were at most n.
// The kinds go up to 10^6: on the 2nd sample the kind 1000000 of garland 1 is never cleared, and
// garland 2 prints 23 instead of 16.
const int MAXC = 1000000;
static long long cnt[MAXC + 1], pos[MAXC + 1];

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int t;
    cin >> t;
    string out;
    while (t--) {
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
        for (int x = 1; x <= n; x++) cnt[x] = pos[x] = 0;
        out += to_string(ans) + "\n";
    }
    cout << out;
    return 0;
}
