#include <bits/stdc++.h>
using namespace std;

// Tower i (0-indexed) may have any height from lo[i] to hi[i]. Return the count modulo 1000000007.
int countTowers(int n, int d, int e, const vector<int>& lo, const vector<int>& hi) {
    const int MOD = 1000000007;
    int top = *max_element(hi.begin(), hi.end());
    vector<int> cur(top + 1, 0), nxt(top + 1, 0), p(top + 1, 0);
    for (int x = lo[0]; x <= hi[0]; x++) cur[x] = 1;
    auto range = [&](int a, int b) {
        a = a > 1 ? a : 1;
        b = b < top ? b : top;
        if (a > b) return 0;
        return (p[b] - p[a - 1] + MOD) % MOD;
    };
    for (int i = 1; i < n; i++) {
        for (int x = 1; x <= top; x++) p[x] = (p[x - 1] + cur[x]) % MOD;
        fill(nxt.begin(), nxt.end(), 0);
        for (int x = lo[i]; x <= hi[i]; x++) {
            int ways = range(x - e, x + e);
            if (d > 0) ways = (ways - range(x - d + 1, x + d - 1) + MOD) % MOD;
            nxt[x] = ways;  // viz: fill
        }
        cur.swap(nxt);
    }
    int total = 0;
    for (int x = 1; x <= top; x++) total = (total + cur[x]) % MOD;
    return total;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, d, e;
    cin >> n >> d >> e;
    vector<int> lo(n), hi(n);
    for (int i = 0; i < n; i++) cin >> lo[i] >> hi[i];
    cout << countTowers(n, d, e, lo, hi) << '\n';
    return 0;
}
