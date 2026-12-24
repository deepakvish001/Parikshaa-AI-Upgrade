#include <bits/stdc++.h>
using namespace std;

typedef vector<vector<long long>> Table;
const long long NONE = LLONG_MAX / 4;

static Table joinTables(const Table& x, const Table& y) {
    int v = y.size();
    Table z(x.size(), vector<long long>(v, NONE));
    for (size_t i = 0; i < x.size(); i++)
        for (int m = 0; m < v; m++) {
            if (x[i][m] == NONE) continue;
            for (int j = 0; j < v; j++)
                if (y[m][j] != NONE) z[i][j] = min(z[i][j], x[i][m] + y[m][j]);
        }
    return z;
}

long long cheapestTaps(int v, const vector<array<int, 3>>& buttons, int k) {
    Table step(v, vector<long long>(v, NONE));
    for (auto& t : buttons) step[t[0] - 1][t[1] - 1] = min<long long>(step[t[0] - 1][t[1] - 1], t[2]);
    Table reach(1, vector<long long>(v, NONE));
    reach[0][0] = 0;
    while (k) {
        if (k & 1) reach = joinTables(reach, step);  // viz: use
        step = joinTables(step, step);  // viz: double
        k >>= 1;
    }
    return reach[0][v - 1] == NONE ? -1 : reach[0][v - 1];
}

int main() {
    int v, e, k;
    cin >> v >> e >> k;
    vector<array<int, 3>> buttons(e);
    for (auto& t : buttons) cin >> t[0] >> t[1] >> t[2];
    cout << cheapestTaps(v, buttons, k) << '\n';
    return 0;
}
