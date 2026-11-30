#include <bits/stdc++.h>
using namespace std;

// The contest template: fast I/O, a loop over the t garlands, 1 solve() per garland, and all
// answers joined in 1 string. Flower j of kind x adds k * j - s, where k earlier flowers of kind x
// stand at positions adding up to s. cnt and pos are made once at full size; after a garland we
// clear only the kinds it used, so the reset costs O(n), not O(10^6). The answer reaches about
// 1.3 * 10^15, so it is long long, and so is pos.
const int MAXC = 1000000;
static long long cnt[MAXC + 1], pos[MAXC + 1];
string out;

void solve() {
    int n;
    cin >> n;
    vector<int> c(n + 1);
    long long ans = 0;
    for (int j = 1; j <= n; j++) {
        cin >> c[j];
        int x = c[j];
        long long k = cnt[x], s = pos[x];
        ans += k * j - s;                                                      // viz: add
        cnt[x] = k + 1;
        pos[x] = s + j;
    }
    for (int j = 1; j <= n; j++) cnt[c[j]] = pos[c[j]] = 0;   // reset only what we used
    out += to_string(ans);                                                     // viz: answer
    out += '\n';
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int t;
    cin >> t;
    while (t--) solve();
    cout << out;
    return 0;
}
