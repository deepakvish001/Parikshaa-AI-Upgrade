#include <bits/stdc++.h>
using namespace std;

// Return the 0-based index of the row with the largest sum (first one on a tie).
int bestRow(const vector<vector<int>>& g) {
    int best = 0;
    long long bestSum = LLONG_MIN;
    for (int r = 0; r < (int)g.size(); r++) {
        long long s = 0;
        for (int x : g[r]) s += x;
        if (s > bestSum) {
            bestSum = s;
            best = r;
        }
    }
    return best;
}

int main() {
    int n, m;
    cin >> n >> m;
    vector<vector<int>> g(n, vector<int>(m));
    for (int r = 0; r < n; r++)
        for (int c = 0; c < m; c++) cin >> g[r][c];
    cout << bestRow(g) << '\n';
    return 0;
}
