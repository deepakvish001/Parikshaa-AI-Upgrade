#include <bits/stdc++.h>
using namespace std;

// Merge road stretches [l, r]. Touching stretches join.
// Sort by start; extend the last block or start a new one: O(n log n).
vector<pair<int, int>> mergeAll(vector<pair<int, int>> v) {
    sort(v.begin(), v.end());
    vector<pair<int, int>> res;
    for (auto [l, r] : v) {
        if (!res.empty() && l <= res.back().second)
            res.back().second = max(res.back().second, r);
        else
            res.push_back({l, r});
    }
    return res;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<pair<int, int>> v(n);
    for (auto& [l, r] : v) cin >> l >> r;
    vector<pair<int, int>> res = mergeAll(v);
    long long total = 0;
    for (auto [l, r] : res) total += r - l;
    cout << res.size() << " " << total << "\n";
    for (auto [l, r] : res) cout << l << " " << r << "\n";
}
