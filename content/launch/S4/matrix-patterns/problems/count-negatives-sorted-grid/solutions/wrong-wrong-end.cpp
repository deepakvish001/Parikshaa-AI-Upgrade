#include <bits/stdc++.h>
using namespace std;

// Mistake: in each row it finds the first negative column j correctly, but then adds j, the
// number of cells BEFORE it (the non-negative ones), instead of m - j, the cells from j to the end.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m;
    cin >> n >> m;
    int count = 0;
    for (int i = 0; i < n; i++) {
        vector<int> row(m);
        for (auto& x : row) cin >> x;
        int j = 0;
        while (j < m && row[j] >= 0) j++;
        count += j;
    }
    cout << count << "\n";
    return 0;
}
