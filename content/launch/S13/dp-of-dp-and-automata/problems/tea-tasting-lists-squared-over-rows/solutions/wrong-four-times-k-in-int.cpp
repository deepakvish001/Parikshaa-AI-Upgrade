#include <bits/stdc++.h>
using namespace std;

const long long MOD = 1000000007LL;

int pairsOfLists(long long n, long long k) {
    // the sums over all rows: f*f, f*last[c], last[c]*last[c], last[c]*last[e] with c != e
    vector<vector<long long>> move = {
        {(int)(4u * (unsigned)k), -4, 1, 0},
        {2 * k, 2 * k - 3, 0, -1},
        {k, 0, k - 1, 0},
        {0, 2 * (k - 1), 0, k - 2},
    };
    for (auto& row : move) for (long long& x : row) x = (x % MOD + MOD) % MOD;
    vector<long long> sums = {1, 0, 0, 0};
    while (n > 0) {
        if (n & 1) {
            vector<long long> fresh(4, 0);
            for (int r = 0; r < 4; r++) {
                for (int c = 0; c < 4; c++) fresh[r] = (fresh[r] + move[r][c] * sums[c]) % MOD;  // viz: row
            }
            sums = fresh;
        }
        vector<vector<long long>> twice(4, vector<long long>(4, 0));
        for (int r = 0; r < 4; r++)
            for (int c = 0; c < 4; c++)
                for (int i = 0; i < 4; i++) twice[r][c] = (twice[r][c] + move[r][i] * move[i][c]) % MOD;
        move = twice;
        n >>= 1;
    }
    return (int)sums[0];
}

int main() {
    long long n, k;
    cin >> n >> k;
    cout << pairsOfLists(n, k) << '\n';
    return 0;
}
