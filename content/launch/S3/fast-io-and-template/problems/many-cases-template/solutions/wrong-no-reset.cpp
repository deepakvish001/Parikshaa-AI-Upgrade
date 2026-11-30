#include <bits/stdc++.h>
using namespace std;

// The right formula and fast I/O, but cnt and pos are global and never cleared: the 2nd garland
// still sees the flowers of the 1st one. On the 1st sample, garland 2 (7 7 7 7) also counts the
// 2 flowers of kind 7 from garland 1 and prints 2 instead of 10, and garland 3 prints -2.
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
        out += to_string(ans) + "\n";
    }
    cout << out;
    return 0;
}
