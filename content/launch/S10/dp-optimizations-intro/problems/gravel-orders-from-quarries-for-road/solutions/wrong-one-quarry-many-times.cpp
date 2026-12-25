#include <bits/stdc++.h>
using namespace std;

// Quarry i sells nothing, or lo[i]..hi[i] tonnes for fee[i] + rate[i] * x. Return the cost of at least W tonnes, or -1.
long long cheapestGravel(int n, int W, const vector<int>& lo, const vector<int>& hi, const vector<int>& fee, const vector<int>& rate) {
    const long long INF = 1000000000000000000LL;
    vector<long long> dp(W + 1, INF), nxt, key(W + 1);
    vector<int> q(W + 1);
    dp[0] = 0;
    for (int i = 0; i < n; i++) {
        int a = lo[i], b = hi[i];
        long long f = fee[i], r = rate[i];
        nxt = dp;
        for (int u = 0; u <= W; u++) key[u] = dp[u] - r * u;
        int head = 0, tail = 0;
        for (int w = a; w < W; w++) {
            key[w - a] = nxt[w - a] - r * (w - a);
            while (tail > head && key[q[tail - 1]] >= key[w - a]) tail--;
            q[tail++] = w - a;
            if (q[head] < w - b) head++;
            nxt[w] = min(nxt[w], nxt[q[head]] - r * q[head] + f + r * w);  // viz: take
        }
        for (int u = max(0, W - b); u <= W; u++) {
            long long x = max(a, W - u);
            nxt[W] = min(nxt[W], dp[u] + f + r * x);
        }
        dp = nxt;
    }
    return dp[W] < INF ? dp[W] : -1;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, W;
    cin >> n >> W;
    vector<int> lo(n), hi(n), fee(n), rate(n);
    for (int i = 0; i < n; i++) cin >> lo[i] >> hi[i] >> fee[i] >> rate[i];
    cout << cheapestGravel(n, W, lo, hi, fee, rate) << '\n';
    return 0;
}
