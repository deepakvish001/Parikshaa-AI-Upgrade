#include <bits/stdc++.h>
using namespace std;

// need[i] and food[i] belong to village i (0-based). Return {parcels, stamina}.
pair<int, long long> bestRound(long long cap, long long start, const vector<long long>& need, const vector<long long>& food) {
    int n = need.size();
    vector<long long> best(1 << n, -1);
    best[0] = start;
    int count = 0;
    long long left = start;
    for (int mask = 0; mask < (1 << n); mask++) {
        long long now = best[mask];
        if (now < 0) continue;
        int done = __builtin_popcount(mask);
        if (done > count || (done == count && now > left)) {
            count = done;
            left = now;
        }
        for (int i = 0; i < n; i++) {
            if ((mask >> i & 1) || now < need[i]) continue;
            long long after = min(cap, now - need[i] + food[i]);  // viz: go
            if (best[mask | 1 << i] < 0) best[mask | 1 << i] = after;
        }
    }
    return {count, left};
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    long long cap, start;
    cin >> n >> cap >> start;
    vector<long long> need(n), food(n);
    for (int i = 0; i < n; i++) cin >> need[i] >> food[i];
    auto [count, left] = bestRound(cap, start, need, food);
    cout << count << ' ' << left << '\n';
    return 0;
}
