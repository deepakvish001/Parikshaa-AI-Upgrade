#include <bits/stdc++.h>
using namespace std;

// Return the number of ways modulo 998244353.
int countTrios(int n, int limit, const vector<int>& height) {
    const int MOD = 998244353;
    vector<int> h = height;
    sort(h.begin(), h.end());
    static long long cur[31][21][1001], nxt[31][21][1001];
    memset(cur, 0, sizeof cur);
    cur[0][0][0] = 1;
    for (int i = 0; i < n; i++) {
        int step = i ? h[i] - h[i - 1] : 0, left = n - i - 1;
        memset(nxt, 0, sizeof nxt);
        for (int one = 0; one <= 30; one++)
            for (int two = 0; two <= 20; two++) {
                int cost = (one + two) * step;
                for (int used = 0; used + cost <= limit; used++) {
                    long long v = cur[one][two][used];
                    if (!v) continue;
                    int now = used + cost;
                    if (2 * (one + 1) + two <= left) nxt[one + 1][two][now] = (nxt[one + 1][two][now] + v) % MOD;
                    if (one && 2 * (one - 1) + two + 1 <= left) nxt[one - 1][two + 1][now] = (nxt[one - 1][two + 1][now] + v * one) % MOD;
                    if (two && 2 * one + two - 1 <= left) nxt[one][two - 1][now] = (nxt[one][two - 1][now] + v * two) % MOD;
                }
            }
        memcpy(cur, nxt, sizeof cur);  // viz: dancer
    }
    long long total = 0;
    for (int used = 0; used <= limit; used++) total = (total + cur[0][0][used]) % MOD;
    return total;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, limit;
    cin >> n >> limit;
    vector<int> height(n);
    for (int& v : height) cin >> v;
    cout << countTrios(n, limit, height) << '\n';
    return 0;
}
