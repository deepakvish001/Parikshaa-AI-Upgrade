#include <bits/stdc++.h>
using namespace std;

// kind i: weight s[i], take 0 or lo[i]..hi[i] pieces. Return the loads of weight w mod 1000000007.
int countLoads(int w, const vector<int>& s, const vector<int>& lo, const vector<int>& hi) {
    const long long mod = 1000000007;
    vector<long long> dp(w + 1, 0);
    dp[0] = 1;
    for (size_t i = 0; i < s.size(); i++) {
        vector<long long> run = dp;
        for (int x = s[i]; x <= w; x++) run[x] = (run[x] + run[x - s[i]]) % mod;
        long long near = 1LL * lo[i] * s[i], far = (hi[i] + 1LL) * s[i];
        vector<long long> fresh = dp;
        for (long long x = near; x <= w; x++) {
            long long block = run[x - near] - (x >= far ? run[x - far] : 0);
            fresh[x] = ((fresh[x] + block) % mod + mod) % mod;  // viz: add
        }
        dp = fresh;
    }
    return (int)dp[w];
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, w;
    cin >> n >> w;
    vector<int> s(n), lo(n), hi(n);
    for (int i = 0; i < n; i++) cin >> s[i] >> lo[i] >> hi[i];
    cout << countLoads(w, s, lo, hi) << '\n';
    return 0;
}
