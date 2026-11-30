#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m, k, t;
    cin >> n >> m >> k >> t;
    for (int s = 0; s < k; s++) {
        int r1, c1, r2, c2;
        cin >> r1 >> c1 >> r2 >> c2;
        // TODO: record this sheet
    }
    long long exact = 0;     // TODO: cells under exactly t sheets
    long long covered = 0;   // TODO: cells under at least 1 sheet
    cout << exact << ' ' << covered << '\n';
    return 0;
}
