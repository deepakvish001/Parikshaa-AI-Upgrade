#include <bits/stdc++.h>
using namespace std;

// Mistake: reads "clear the row and the column" as "clear the row". It finds every row with an
// original 0 and wipes it, but the columns of those 0s keep their other numbers.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m;
    cin >> n >> m;
    vector<vector<long long>> a(n, vector<long long>(m));
    for (auto& r : a)
        for (auto& v : r) cin >> v;
    for (int i = 0; i < n; i++) {
        bool has = false;
        for (int j = 0; j < m; j++)
            if (a[i][j] == 0) has = true;
        if (has) fill(a[i].begin(), a[i].end(), 0);
    }
    string out;
    for (int i = 0; i < n; i++) {
        for (int j = 0; j < m; j++) {
            if (j) out += ' ';
            out += to_string(a[i][j]);
        }
        out += '\n';
    }
    cout << out;
    return 0;
}
