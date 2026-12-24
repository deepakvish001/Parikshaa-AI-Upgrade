#include <bits/stdc++.h>
using namespace std;

int mostKilos(const vector<vector<int>>& kg) {
    vector<int> best = kg[0];
    int m = best.size();
    for (size_t i = 1; i < kg.size(); i++) {
        vector<int> nxt(m);
        for (int j = 0; j < m; j++) {
            int above = best[j];
            if (j > 0) above = std::max(above, best[j - 1]);
            if (j + 1 < m) above = std::max(above, best[j + 1]);
            nxt[j] = kg[i][j] + above;  // viz: pick
        }
        best = nxt;
    }
    return *max_element(best.begin(), best.end());
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m;
    cin >> n >> m;
    vector<vector<int>> kg(n, vector<int>(m));
    for (auto& row : kg)
        for (int& x : row) cin >> x;
    cout << mostKilos(kg) << '\n';
    return 0;
}
