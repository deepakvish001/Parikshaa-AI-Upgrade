#include <bits/stdc++.h>
using namespace std;

// Wrong: best starts at 0 and is returned as it is when no row has a 1,
// so a grid of only 0s prints 0 instead of -1.
int rowWithMostOnes(const vector<vector<int>>& g) {
    int best = 0, bestCount = 0;
    for (int i = 0; i < (int)g.size(); i++) {
        int ones = 0;
        for (int x : g[i]) ones += x;
        if (ones > bestCount) {
            bestCount = ones;
            best = i + 1;
        }
    }
    return best;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int t;
    cin >> t;
    while (t--) {
        int n, m;
        cin >> n >> m;
        vector<vector<int>> g(n, vector<int>(m));
        for (int i = 0; i < n; i++)
            for (int c = 0; c < m; c++) cin >> g[i][c];
        cout << rowWithMostOnes(g) << '\n';
    }
    return 0;
}
