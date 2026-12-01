#include <bits/stdc++.h>
using namespace std;

// Merge road stretches [l, r]. Touching stretches join.
// Sort by start; extend the last block or start a new one: O(n log n).
vector<pair<int, int>> mergeAll(vector<pair<int, int>> v) {
    vector<pair<int, int>> res;
    // TODO: your code here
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
