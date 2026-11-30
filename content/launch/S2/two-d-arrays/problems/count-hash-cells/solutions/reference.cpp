#include <bits/stdc++.h>
using namespace std;

// Every cell of every row: count the trees.
int countHash(const vector<string>& g) {
    int total = 0;
    for (size_t r = 0; r < g.size(); r++)
        for (size_t c = 0; c < g[r].size(); c++)
            if (g[r][c] == '#') total++;
    return total;
}

// bestCount starts at -1, so row 0 always becomes the first best. Strict > keeps the first row on a tie.
int bestRow(const vector<string>& g) {
    int best = 0;
    int bestCount = -1;
    for (int r = 0; r < (int)g.size(); r++) {
        int cnt = 0;
        for (size_t c = 0; c < g[r].size(); c++)
            if (g[r][c] == '#') cnt++;
        if (cnt > bestCount) {  // viz: row
            bestCount = cnt;
            best = r;  // viz: best
        }
    }
    return best + 1;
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
