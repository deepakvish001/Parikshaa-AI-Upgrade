#include <bits/stdc++.h>
using namespace std;

static vector<int> leastRotation(const vector<int>& d) {
    int m = d.size(), i = 0, j = 1, same = 0;
    while (i < m && j < m && same < m) {
        int a = d[(i + same) % m], b = d[(j + same) % m];
        if (a == b) { same++; continue; }
        if (a > b) i += same + 1; else j += same + 1;
        if (i == j) j++;
        same = 0;
    }
    vector<int> out(d);
    rotate(out.begin(), out.begin() + min(i, j), out.end());
    return out;
}
// Return the number of matching pairs of discs.
long long matchingPairs(int k, const vector<vector<int>>& discs) {
    map<vector<int>, int> seen;
    long long total = 0;
    for (const auto& disc : discs) {
        int m = disc.size();
        vector<int> diff(m), turned(m);
        for (int t = 0; t < m; t++) diff[t] = (disc[(t + 1) % m] - disc[t] + k) % k;  // viz: diff
        for (int t = 0; t < m; t++) turned[t] = (k - diff[m - 1 - t]) % k;
        int& group = seen[min(leastRotation(diff), leastRotation(turned))];
        total += group;
        group++;  // viz: group
    }
    return total;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, k;
    cin >> n >> k;
    vector<vector<int>> discs(n);
    for (auto& disc : discs) {
        int m;
        cin >> m;
        disc.resize(m);
        for (int& x : disc) cin >> x;
    }
    cout << matchingPairs(k, discs) << '\n';
    return 0;
}
