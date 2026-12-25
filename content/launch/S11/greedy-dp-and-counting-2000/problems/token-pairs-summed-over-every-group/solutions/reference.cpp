#include <bits/stdc++.h>
using namespace std;

const long long MOD = 1000000007;

// Return the number of pairs added over all groups, modulo 1000000007.
long long totalPairs(vector<int> x, int gap) {
    sort(x.begin(), x.end());
    long long freeWays = 1, freeSum = 0, openWays = 0, openSum = 0;
    vector<pair<long long, long long>> born;
    int old = 0;
    for (int i = 0; i < (int)x.size(); i++) {
        while (old < i && x[i] - x[old] > gap) {
            freeWays = (freeWays + born[old].first) % MOD;
            freeSum = (freeSum + born[old].second) % MOD;
            openWays = (openWays - born[old].first + MOD) % MOD;
            openSum = (openSum - born[old].second + MOD) % MOD;
            old++;
        }
        born.push_back({freeWays, freeSum});
        long long ways = (freeWays + openWays) % MOD;
        long long sum = (freeSum + openSum + openWays) % MOD;
        openSum = (openSum + freeSum) % MOD;
        openWays = ways;
        freeWays = ways, freeSum = sum;  // viz: take
    }
    return (freeSum + openSum) % MOD;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, gap;
    cin >> n >> gap;
    vector<int> x(n);
    for (int& v : x) cin >> v;
    cout << totalPairs(x, gap) << '\n';
    return 0;
}
