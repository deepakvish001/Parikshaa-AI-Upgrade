#include <bits/stdc++.h>
using namespace std;

// Return the largest number of bundles.
int mostBundles(const vector<int>& runs, int n) {
    vector<int> low(n + 1, 1000000000);
    for (int i = n - 1; i >= 0; i--) low[i] = std::min(low[i + 1], runs[i]);
    int high = 0, total = 0;
    for (int i = 0; i < n; i++) {
        high = std::max(high, runs[i]);
        if (high <= low[i + 1]) total++;  // viz: cut
    }
    return total;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<int> runs(n);
    for (int& v : runs) cin >> v;
    cout << mostBundles(runs, n) << '\n';
    return 0;
}
