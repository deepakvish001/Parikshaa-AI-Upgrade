#include <bits/stdc++.h>
using namespace std;

// Return the smallest total cost.
long long teamCost(int n, int k, long long fee, const vector<long long>& power) {
    vector<long long> a = power;
    sort(a.begin(), a.end());
    vector<double> dp(n + 1, 0), slope, base;
    size_t head = 0;
    for (int i = k; i <= n; i++) {
        int j = i - k;
        if (j == 0 || j >= k) {
            double m = -2.0 * a[j], c = dp[j] + (double)a[j] * a[j];
            bool use = true;
            if (slope.size() > head && slope.back() == m) {
                if (base.back() <= c) {
                    use = false;
                } else {
                    slope.pop_back();
                    base.pop_back();
                }
            }
            if (use) {
                while (slope.size() - head >= 2) {
                    size_t s = slope.size();
                    __int128 left = (__int128)(c - base[s - 2]) * (slope[s - 2] - slope[s - 1]);
                    __int128 right = (__int128)(base[s - 1] - base[s - 2]) * (slope[s - 2] - m);
                    if (left > right) break;
                    slope.pop_back();
                    base.pop_back();
                }
                slope.push_back(m);  // viz: add
                base.push_back(c);
            }
        }
        double x = a[i - 1];
        while (slope.size() - head >= 2 && slope[head + 1] * x + base[head + 1] <= slope[head] * x + base[head]) head++;
        dp[i] = fee + x * x + slope[head] * x + base[head];  // viz: cut
    }
    return dp[n];
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, k;
    long long fee;
    cin >> n >> k >> fee;
    vector<long long> power(n);
    for (auto& p : power) cin >> p;
    cout << teamCost(n, k, fee, power) << '\n';
    return 0;
}
