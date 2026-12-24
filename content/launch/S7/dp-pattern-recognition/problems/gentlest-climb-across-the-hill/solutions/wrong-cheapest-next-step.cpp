#include <bits/stdc++.h>
using namespace std;

long long leastClimb(const vector<vector<int>>& h) {
    int r = h.size(), c = h[0].size(), i = 0, j = 0;
    long long total = 0;
    while (i < r - 1 || j < c - 1) {
        long long down = i + 1 < r ? max(0, h[i + 1][j] - h[i][j]) : LLONG_MAX;
        long long right = j + 1 < c ? max(0, h[i][j + 1] - h[i][j]) : LLONG_MAX;
        if (down < right) { total += down; i++; } else { total += right; j++; }
    }
    return total;
}

int main() {
    int r, c;
    cin >> r >> c;
    vector<vector<int>> h(r, vector<int>(c));
    for (auto& row : h) for (int& x : row) cin >> x;
    cout << leastClimb(h) << '\n';
}
