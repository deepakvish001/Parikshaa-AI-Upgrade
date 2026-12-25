#include <bits/stdc++.h>
using namespace std;

const long long P = 998244353;

// price[i][j] is for the point after row i and column j (both from 0).
long long turningCost(int r, int c, const vector<vector<long long>>& price) {
    // lines[k][mask] = ways to fill k rows so that exactly the cells of mask stick out below
    vector<vector<long long>> lines(r + 1);
    vector<long long> cur(1 << c, 0);
    cur[0] = 1;
    lines[0] = cur;
    for (int i = 0; i < r; i++) {
        for (int j = 0; j < c; j++) {
            vector<long long> nxt(1 << c, 0);
            for (int mask = 0; mask < (1 << c); mask++) {
                long long ways = cur[mask];
                if (ways == 0) continue;
                if (mask >> j & 1) {
                    nxt[mask ^ (1 << j)] += ways;
                } else {
                    nxt[mask | (1 << j)] += ways;
                    if (j + 1 < c && !(mask >> (j + 1) & 1)) nxt[mask | (2 << j)] += ways;
                }
            }
            for (long long& x : nxt) x %= P;
            cur = nxt;  // viz: cell
        }
        lines[i + 1] = cur;
    }
    long long answer = 0;
    for (int k = 1; k < r; k++) {
        // table[j][x + 8] = layouts whose signed count at this point is x
        vector<vector<long long>> table(c, vector<long long>(17, 0));
        for (int mask = 0; mask < (1 << c); mask++) {
            long long ways = lines[k][mask] * lines[r - k][mask] % P;
            if (ways == 0) continue;
            int level = 8;
            for (int j = 0; j + 1 < c; j++) {
                if (mask >> j & 1) level += (j & 1) ? -1 : 1;
                table[j][level] = (table[j][level] + ways) % P;
            }
        }
        for (int j = 0; j + 1 < c; j++) {
            long long pairs = 0;
            for (int a = 0; a < 17; a++) {
                for (int b = a + 1; b < 17; b++) {
                    pairs = (pairs + table[j][a] * table[j][b] % P * min(2, b - a)) % P;
                }
            }
            answer = (answer + 2 * pairs % P * (price[k - 1][j] % P)) % P;
        }
    }
    return answer;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int r, c;
    cin >> r >> c;
    vector<vector<long long>> price(r - 1, vector<long long>(c - 1));
    for (auto& row : price) for (long long& x : row) cin >> x;
    cout << turningCost(r, c, price) << '\n';
    return 0;
}
