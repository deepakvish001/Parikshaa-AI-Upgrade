#include <bits/stdc++.h>
using namespace std;

int countPlans(int n, int k, int lo, int hi) {
    const long long mod = 1000000007LL;
    vector<vector<int>> ways(n + 1, vector<int>(n + 1, 0));
    vector<int> total(n + 1, 0);
    for (int i = 1; i <= n; i++) {
        for (int len = lo; len <= hi && len <= i; len++) {
            long long now = k;
            if (len < i) {
                long long before = (total[i - len] - ways[i - len][len] + mod) % mod;
                now = (int)((unsigned)before * (unsigned)(k - 1)) % mod;
now = (now + mod) % mod;
            }
            ways[i][len] = (int)now;
            total[i] = (int)((total[i] + now) % mod); // viz: add
        }
    }
    return total[n];
}

int main() {
    int n, k, lo, hi;
    cin >> n >> k >> lo >> hi;
    cout << countPlans(n, k, lo, hi) << "\n";
}
