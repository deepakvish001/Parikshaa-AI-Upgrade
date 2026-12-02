#include <bits/stdc++.h>
using namespace std;

const int LIMIT = 1000000;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    vector<unsigned char> omega(LIMIT + 1, 0);
    for (int p = 2; p <= LIMIT; p++)
        if (omega[p] == 0)
            for (int m = p; m <= LIMIT; m += p) omega[m]++;
    vector<vector<int>> pre(8, vector<int>(LIMIT + 1, 0));
    for (int k = 1; k <= 7; k++)
        for (int x = 1; x <= LIMIT; x++) pre[k][x] = pre[k][x - 1] + (omega[x] == k);
    int q;
    cin >> q;
    while (q--) {
        int n, k;
        cin >> n >> k;
        // Bug: counts the numbers below n, so n itself is never counted
        cout << pre[k][n - 1] << '\n';
    }
    return 0;
}
