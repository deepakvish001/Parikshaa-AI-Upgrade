#include <bits/stdc++.h>
using namespace std;

// lo and hi are strings of the same length. Return the count modulo 1000000007.
long long countBothWays(const string& lo, const string& hi) {
    const int MOD = 1000000007;
    int w = lo.size();
    array<int, 36> ways{}, nxt{};
    ways[(1 * 2 + 1) * 9 + 4] = 1;
    for (int i = 0; i < w; i++) {
        int low = lo[i] - '0', high = hi[i] - '0';
        int mirrorLow = lo[w - 1 - i] - '0', mirrorHigh = hi[w - 1 - i] - '0';
        nxt.fill(0);
        for (int s = 0; s < 36; s++) {
            if (!ways[s]) continue;
            int tl = s / 18, th = s / 9 % 2, a = s % 9 / 3, b = s % 3;
            for (int d = tl ? low : 0; d <= (th ? high : 9); d++) {
                int na = d == mirrorLow ? a : (d > mirrorLow ? 2 : 0);
                int nb = d == mirrorHigh ? b : (d > mirrorHigh ? 2 : 0);
                int t = ((tl && d == low) * 2 + (th && d == high)) * 9 + na * 3 + nb;
                nxt[t] = (nxt[t] + ways[s]) % MOD;
            }
        }
        ways = nxt;  // viz: place
    }
    long long total = 0;
    for (int s = 0; s < 36; s++)
        if (s % 9 / 3 >= 1 && s % 3 <= 1) total = (total + ways[s]) % MOD;
    return total;
}

int main() {
    string lo, hi;
    cin >> lo >> hi;
    cout << countBothWays(lo, hi) << '\n';
    return 0;
}
