#include <bits/stdc++.h>
using namespace std;

int bestSeats(const vector<vector<int>>& g) {
    int c = g[0].size();
    vector<int> masks;
    for (int m = 0; m < (1 << c); m++)
        if (!(m & (m >> 1) & (m >> 2))) masks.push_back(m);
    vector<int> best(masks.size(), -1), cur(masks.size(), -1);
    best[0] = 0;
    for (const auto& row : g) {
        for (size_t t = 0; t < masks.size(); t++) {
            int m = masks[t], value = 0;
            bool ok = true;
            for (int j = 0; j < c; j++)
                if (m >> j & 1) {
                    if (row[j] < 0) ok = false;
                    value += row[j];
                }
            cur[t] = -1;
            if (!ok) continue;
            int top = -1;
            for (size_t k = 0; k < masks.size(); k++)
                if (!(masks[k] & (m << 1)) && !(masks[k] & (m >> 1))) top = max(top, best[k]);
            cur[t] = top + value;  // viz: row
        }
        best = cur;
    }
    return *max_element(best.begin(), best.end());
}

int main() {
    int r, c;
    cin >> r >> c;
    vector<vector<int>> g(r, vector<int>(c));
    for (auto& row : g)
        for (int& v : row) cin >> v;
    cout << bestSeats(g) << '\n';
    return 0;
}
