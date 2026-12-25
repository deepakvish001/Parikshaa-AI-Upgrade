#include <bits/stdc++.h>
using namespace std;

struct Bay {
    vector<int> before, after;
    vector<long long> dp, fresh;
    int left = 0, right = -1;
    long long cost = 0;

    void moveTo(int l, int r) {
        while (right < r) { right++; if (before[right] >= left) cost += right - before[right]; }
        while (left > l) { left--; if (after[left] <= right) cost += after[left] - left; }
        while (right > r) { if (before[right] >= left) cost -= right - before[right]; right--; }
        while (left < l) { if (after[left] <= right) cost -= after[left] - left; left++; }
    }

    void solve(int lo, int hi, int first, int last) {
        if (lo > hi) return;
        int mid = (lo + hi) / 2, end = mid - 1, pick = first;
        moveTo(first, end);
        long long best = LLONG_MAX, now = cost;
        for (int cut = first; cut <= min(last, end); cut++) {
            if (dp[cut] + now < best) best = dp[cut] + now, pick = cut;
            if (after[cut] <= end) now -= after[cut] - cut;
        }
        fresh[mid] = best;  // viz: mid
        solve(lo, mid - 1, first, max(first, pick - 1));
        solve(mid + 1, hi, pick, last);
    }
};

// crop[0..n-1]. Return the smallest total belt length with exactly k bays.
long long beltLength(int n, int k, const vector<int>& crop) {
    Bay bay;
    bay.before.assign(n, -1000000000);
    bay.after.assign(n, 1000000000);
    vector<int> seen(n + 1, -1);
    for (int i = 0; i < n; i++) {
        if (seen[crop[i]] >= 0) bay.before[i] = seen[crop[i]], bay.after[seen[crop[i]]] = i;
        seen[crop[i]] = i;
    }
    bay.dp.assign(n + 1, 1000000000000000000LL);
    bay.dp[0] = 0;
    for (int layer = 1; layer <= k; layer++) {
        bay.fresh.assign(n + 1, 1000000000000000000LL);
        bay.solve(layer, n, layer - 1, n - 1);
        bay.dp = bay.fresh;
    }
    return bay.dp[n];
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, k;
    cin >> n >> k;
    vector<int> crop(n);
    for (auto& x : crop) cin >> x;
    cout << beltLength(n, k, crop) << '\n';
    return 0;
}
