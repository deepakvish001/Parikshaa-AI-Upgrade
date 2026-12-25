#include <bits/stdc++.h>
using namespace std;

// {number of pots, smallest total cost}, with the cost kept in 32 bits
pair<int, int> bestDisplay(int n, const vector<int>& s, const vector<int>& c) {
    vector<int> sizes = s;
    sort(sizes.begin(), sizes.end());
    sizes.erase(unique(sizes.begin(), sizes.end()), sizes.end());
    int m = sizes.size();
    // a pair is {length, minus cost}: larger is better
    vector<pair<int, int>> tree(m + 1, {0, 0});
    pair<int, int> best = {0, 0};
    for (int i = 0; i < n; i++) {
        int at = lower_bound(sizes.begin(), sizes.end(), s[i]) - sizes.begin();
        pair<int, int> before = {0, 0};
        for (int k = at; k > 0; k &= k - 1) before = max(before, tree[k]);
        pair<int, int> here = {before.first + 1, before.second - c[i]};  // viz: place
        best = max(best, here);
        for (int k = at + 1; k <= m; k += k & -k) tree[k] = max(tree[k], here);
    }
    return {best.first, -best.second};
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<int> s(n), c(n);
    for (int& x : s) cin >> x;
    for (int& x : c) cin >> x;
    auto [count_of, cost] = bestDisplay(n, s, c);
    cout << count_of << ' ' << cost << '\n';
    return 0;
}
