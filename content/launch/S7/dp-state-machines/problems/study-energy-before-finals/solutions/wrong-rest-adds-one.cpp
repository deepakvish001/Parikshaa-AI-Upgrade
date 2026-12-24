#include <bits/stdc++.h>
using namespace std;

long long bestMarks(int n, int cap, const vector<int>& gain) {
    vector<long long> dp(cap + 1, -1);
    dp[cap] = 0;
    for (int i = 0; i < n; i++) {
        vector<long long> next(cap + 1, -1);
        for (int e = 0; e <= cap; e++) {
            if (dp[e] < 0) continue;
            int up = min(cap, e + 1);
            next[up] = max(next[up], dp[e]);
            if (e > 0) next[e - 1] = max(next[e - 1], dp[e] + gain[i]);  // viz: study
        }
        dp = next;
    }
    return *max_element(dp.begin(), dp.end());
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, cap;
    cin >> n >> cap;
    vector<int> gain(n);
    for (int& v : gain) cin >> v;
    cout << bestMarks(n, cap, gain) << '\n';
    return 0;
}
