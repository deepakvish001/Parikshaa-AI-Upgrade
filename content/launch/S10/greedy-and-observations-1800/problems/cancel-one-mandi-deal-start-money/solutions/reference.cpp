#include <bits/stdc++.h>
using namespace std;

// Deals are indexed from 0. Return the smallest starting money, at most one deal cancelled.
long long leastStart(const vector<long long>& need, const vector<long long>& gain) {
    int n = need.size();
    vector<pair<long long, int>> good, bad;
    for (int i = 0; i < n; i++) {
        if (gain[i] >= 0) good.push_back({need[i], i});
        else bad.push_back({-need[i] - gain[i], i});
    }
    sort(good.begin(), good.end());
    sort(bad.begin(), bad.end());
    good.insert(good.end(), bad.begin(), bad.end());
    vector<long long> wants(n), later(n + 1, -(1LL << 60));
    long long money = 0;
    for (int j = 0; j < n; j++) {
        wants[j] = need[good[j].second] - money;  // viz: want
        money += gain[good[j].second];
    }
    for (int j = n - 1; j >= 0; j--) later[j] = max(later[j + 1], wants[j]);
    long long best = max(0LL, later[0]), before = 0;
    for (int j = 0; j < n; j++) {
        best = min(best, max(before, later[j + 1] + gain[good[j].second]));  // viz: drop
        before = max(before, wants[j]);
    }
    return best;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<long long> need(n), gain(n);
    for (int i = 0; i < n; i++) cin >> need[i] >> gain[i];
    cout << leastStart(need, gain) << '\n';
    return 0;
}
