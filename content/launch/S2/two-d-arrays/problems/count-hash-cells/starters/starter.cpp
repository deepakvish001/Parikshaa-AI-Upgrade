#include <bits/stdc++.h>
using namespace std;

// Return the number of '#' cells in the whole grid g.
int countHash(const vector<string>& g) {
    int total = 0;
    // TODO: your code here
    return total;
}

// Return the row (counting from 1) with the most '#' cells; on a tie, the first such row.
int bestRow(const vector<string>& g) {
    int best = 0;
    // TODO: your code here
    return best;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m;
    cin >> n >> m;
    vector<string> g(n);
    for (int r = 0; r < n; r++) cin >> g[r];
    cout << countHash(g) << ' ' << bestRow(g) << '\n';
    return 0;
}
