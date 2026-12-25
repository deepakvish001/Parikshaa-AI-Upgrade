#include <iostream>
#include <string>
#include <vector>
using namespace std;

int main() {
    int n;
    cin >> n;
    vector<string> can(n);
    for (auto &row : can) cin >> row;
    vector<unsigned int> dp(1 << n, 0);
    dp[0] = 1;
    for (int mask = 0; mask < (1 << n) - 1; mask++) {
        int pos = __builtin_popcount(mask);
        for (int p = 0; p < n; p++)
            if (!(mask >> p & 1) && can[p][pos] == '1') dp[mask | 1 << p] += dp[mask];
    }
    cout << dp.back() % 1000000007u << endl;
}
