#include <bits/stdc++.h>
using namespace std;

int wetDays(const vector<vector<int>>& g) {
    int days = 0;
    for (size_t j = 0; j < g[0].size(); j++) {
        bool everywhere = true;
        for (size_t i = 0; i < g.size(); i++) {
            if (g[i][j] == 0) everywhere = false;  // viz: cell
        }
        if (everywhere) days++;
    }
    return days;
}

int main() {
    int r, c;
    cin >> r >> c;
    vector<vector<int>> g(r, vector<int>(c));
    for (auto& row : g)
        for (int& x : row) cin >> x;
    cout << wetDays(g) << '\n';
    return 0;
}
