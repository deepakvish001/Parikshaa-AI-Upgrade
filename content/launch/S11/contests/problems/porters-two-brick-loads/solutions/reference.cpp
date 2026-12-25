#include <bits/stdc++.h>
using namespace std;

// Return the number of best ways to pair the bricks, modulo 998244353.
int countSplits(int n, vector<int> weight) {
    const long long mod = 998244353;
    sort(weight.begin(), weight.end());
    long long limit = 0;
    for (int i = 0; i < n / 2; i++) limit = max(limit, (long long)weight[i] + weight[n - 1 - i]);
    long long result = 1;
    int k = 0;
    while (k < n && 2LL * weight[n - 1 - k] > limit) {
        long long rest = limit - weight[n - 1 - k];
        long long open = upper_bound(weight.begin(), weight.end(), rest) - weight.begin() - k;
        result = result * open % mod;  // viz: heavy
        k++;
    }
    for (int choices = n - 2 * k - 1; choices > 0; choices -= 2) {
        result = result * choices % mod;  // viz: light
    }
    return (int)result;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<int> weight(n);
    for (int& w : weight) cin >> w;
    cout << countSplits(n, weight) << '\n';
    return 0;
}
