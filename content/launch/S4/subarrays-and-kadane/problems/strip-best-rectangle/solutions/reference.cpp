#include <bits/stdc++.h>
using namespace std;

// Kadane on 1 row of column totals: extend the run while its total is > 0, else start fresh.
long long bestRun(const vector<long long>& col) {
    long long cur = 0, here = LLONG_MIN;   // LLONG_MIN: the run must take at least 1 column
    for (size_t j = 0; j < col.size(); j++) {
        cur = (cur > 0) ? cur + col[j] : col[j];
        here = std::max(here, cur);
    }
    return here;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m;
    cin >> n >> m;
    vector<vector<long long>> a(n, vector<long long>(m));
    for (int i = 0; i < n; i++)
        for (int j = 0; j < m; j++) cin >> a[i][j];
    long long best = LLONG_MIN;   // never start at 0: every block may lose money
    for (int top = 0; top < n; top++) {
        vector<long long> col(m, 0);   // col[j] = a[top][j] + ... + a[bot][j]
        for (int bot = top; bot < n; bot++) {
            for (int j = 0; j < m; j++) col[j] += a[bot][j];   // add row bot to every column total
            long long here = bestRun(col);   // viz: pair
            if (here > best) {
                best = here;   // viz: better
            }
        }
    }
    cout << best << '\n';
    return 0;
}
