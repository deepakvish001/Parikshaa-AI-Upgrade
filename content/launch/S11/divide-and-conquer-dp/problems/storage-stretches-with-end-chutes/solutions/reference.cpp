#include <bits/stdc++.h>
using namespace std;

struct Row {
    vector<long long> total, moment, dp, fresh;

    void solve(int side, int lo, int hi, int first, int last) {
        if (lo > hi) return;
        int mid = (lo + hi) / 2, pick = first;
        long long end = mid - 1, best = LLONG_MAX;
        for (int p = first; p <= min((int)end, last); p++) {
            long long grain = total[mid] - total[p], turn = moment[mid] - moment[p];
            long long value = dp[p] + (side == 0 ? turn - p * grain : end * grain - turn);
            if (value < best) best = value, pick = p;
        }
        fresh[mid] = min(fresh[mid], best);  // viz: mid
        solve(side, lo, mid - 1, first, pick);
        solve(side, mid + 1, hi, pick, last);
    }
};

// w[0..n-1]. Return the smallest total cost with exactly k sections.
long long leastMoving(int n, int k, const vector<long long>& w) {
    Row row;
    row.total.assign(n + 1, 0);
    row.moment.assign(n + 1, 0);
    for (int i = 0; i < n; i++) {
        row.total[i + 1] = row.total[i] + w[i];
        row.moment[i + 1] = row.moment[i] + w[i] * i;
    }
    row.dp.assign(n + 1, 1000000000000000000LL);
    row.dp[0] = 0;
    for (int layer = 1; layer <= k; layer++) {
        row.fresh.assign(n + 1, 1000000000000000000LL);
        for (int side = 0; side < 2; side++) row.solve(side, layer, n, layer - 1, n - 1);
        row.dp = row.fresh;
    }
    return row.dp[n];
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, k;
    cin >> n >> k;
    vector<long long> w(n);
    for (auto& x : w) cin >> x;
    cout << leastMoving(n, k, w) << '\n';
    return 0;
}
