#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m;
    cin >> n >> m;
    vector<int> a(n), b(m);
    for (auto& x : a) cin >> x;
    for (auto& y : b) cin >> y;
    // 1 map for both boxes: +1 for every sweet in A, -1 for every sweet in B.
    // A code's counts match exactly when its value ends at 0.
    unordered_map<int, int> diff;
    diff.reserve(2 * (n + m));
    for (int i = 0; i < n; i++) {
        int x = a[i];
        diff[x]++;  // viz: plus
    }
    for (int j = 0; j < m; j++) {
        int y = b[j];
        diff[y]--;  // viz: minus
    }
    // The map has no useful order, so look at every code and keep the smallest one that is off.
    int worst = -1;
    for (auto& [v, d] : diff) {
        if (d != 0 && (worst == -1 || v < worst)) worst = v;
    }
    if (worst == -1) {
        cout << "YES\n";
    } else {
        cout << "NO " << worst << "\n";  // viz: found
    }
    return 0;
}
