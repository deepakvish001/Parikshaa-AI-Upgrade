#include <bits/stdc++.h>
using namespace std;

// Return how many x in [lo, hi] have x and x + k both lucky.
long long luckyPairs(long long lo, long long hi, long long k, int m) {
    int addSum = 0;
    for (long long t = k; t > 0; t /= 10) addSum += t % 10;
    auto upto = [&](long long n) {
        int positions = max(to_string(n).size(), to_string(k).size());
        static long long ways[2][21][100][2], nxt[2][21][100][2];
        memset(ways, 0, sizeof ways);
        ways[0][0][0][0] = 1;
        long long bound = n, add = k;
        for (int p = 0; p < positions; p++) {
            int top = bound % 10, a = add % 10;
            bound /= 10;
            add /= 10;
            memset(nxt, 0, sizeof nxt);
            for (int carry = 0; carry < 2; carry++)
                for (int carries = 0; carries <= p; carries++)
                    for (int s = 0; s < m; s++)
                        for (int above = 0; above < 2; above++) {
                            long long w = ways[carry][carries][s][above];
                            if (!w) continue;
                            for (int d = 0; d < 10; d++) {
                                int c = d + a + carry >= 10;
                                int over = d > top || (d == top && above);
                                nxt[c][carries + c][(s + d) % m][over] += w;
                            }
                        }
            memcpy(ways, nxt, sizeof ways);  // viz: digit
        }
        long long total = 0;
        for (int carry = 0; carry < 2; carry++)
            for (int carries = 0; carries <= positions; carries++)
                if (((addSum - 9 * carries) % m + m) % m == 0) total += ways[carry][carries][0][0];
        return total;
    };
    return upto(hi) - upto(lo - 1);
}

int main() {
    long long lo, hi, k;
    int m;
    cin >> lo >> hi >> k >> m;
    cout << luckyPairs(lo, hi, k, m) << '\n';
    return 0;
}
