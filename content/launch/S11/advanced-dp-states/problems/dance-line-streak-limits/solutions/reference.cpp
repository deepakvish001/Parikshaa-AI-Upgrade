#include <bits/stdc++.h>
using namespace std;

int countLines(int n, int a, int b) {
    const int MOD = 1000000007;
    if (n == 1) return 1;
    vector<vector<int>> up(a, vector<int>(n, 0)), down(b, vector<int>(n, 0));
    auto nu = up, nd = down;
    up[0][1] = 1;
    down[0][0] = 1;
    for (int size = 3; size <= n; size++) {
        int old = size - 1;
        for (int k = 0; k < a; k++) {
            int run = 0;
            for (int s = 0; s < size; s++) {
                nu[k][s] = run;  // viz: rise
                if (s == old) break;
                if (k) run = (run + up[k - 1][s]) % MOD;
                else for (int j = 0; j < b; j++) run = (run + down[j][s]) % MOD;
            }
        }
        for (int k = 0; k < b; k++) {
            int run = 0;
            for (int s = old; s >= 0; s--) {
                if (s < old) {
                    if (k) run = (run + down[k - 1][s]) % MOD;
                    else for (int j = 0; j < a; j++) run = (run + up[j][s]) % MOD;
                }
                nd[k][s] = run;  // viz: fall
            }
        }
        up.swap(nu);
        down.swap(nd);
    }
    int total = 0;
    for (auto& row : up) for (int x : row) total = (total + x) % MOD;
    for (auto& row : down) for (int x : row) total = (total + x) % MOD;
    return total;
}

int main() {
    int n, a, b;
    cin >> n >> a >> b;
    cout << countLines(n, a, b) << '\n';
    return 0;
}
