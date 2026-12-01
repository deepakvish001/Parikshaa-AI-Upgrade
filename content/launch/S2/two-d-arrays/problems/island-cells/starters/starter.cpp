#include <bits/stdc++.h>
using namespace std;

// Up, down, left, right as (row change, column change).
const int dr[4] = {-1, 1, 0, 0};
const int dc[4] = {0, 0, -1, 1};

// Return how many '#' cells have no '#' among their 4 neighbours (up, down, left, right).
// Cells outside the map do not count as neighbours.
int countLone(const vector<string>& g) {
    // TODO: your code here
    return 0;
}

// Return how many '#' cells are in the first or last row or the first or last column.
int countBorder(const vector<string>& g) {
    // TODO: your code here
    return 0;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m;
    cin >> n >> m;
    vector<string> g(n);
    for (int r = 0; r < n; r++) cin >> g[r];
    cout << countLone(g) << ' ' << countBorder(g) << '\n';
    return 0;
}
