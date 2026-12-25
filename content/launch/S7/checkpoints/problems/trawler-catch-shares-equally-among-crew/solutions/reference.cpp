#include <bits/stdc++.h>
using namespace std;

long long fairRoutes(int r, int c, int k, const vector<vector<int>>& fish) {
    const long long mod = 1000000007;
    vector<vector<long long>> row(c, vector<long long>(k, 0));
    for (int i = 0; i < r; i++) {
        for (int j = 0; j < c; j++) {
            vector<long long> cur(k, 0);
            int add = fish[i][j] % k;
            if (i == 0 && j == 0) cur[add] = 1;
            else {
                for (int m = 0; m < k; m++) {
                    long long v = i > 0 ? row[j][m] : 0;
                    if (j > 0) v += row[j - 1][m];
                    cur[(m + add) % k] = v % mod;
                }
            }
            row[j] = cur;  // viz: square
        }
    }
    return row[c - 1][0];
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int r, c, k;
    cin >> r >> c >> k;
    vector<vector<int>> fish(r, vector<int>(c));
    for (auto& line : fish)
        for (int& x : line) cin >> x;
    cout << fairRoutes(r, c, k, fish) << '\n';
    return 0;
}
