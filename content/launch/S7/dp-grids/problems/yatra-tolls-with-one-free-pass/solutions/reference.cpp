#include <bits/stdc++.h>
using namespace std;

long long cheapestWithPass(const vector<vector<int>>& toll) {
    int m = toll[0].size();
    const long long inf = 1000000000000LL;
    vector<long long> keep(m, inf), used(m, inf);
    for (size_t r = 0; r < toll.size(); r++) {
        for (int c = 0; c < m; c++) {
            long long a = keep[c], b = used[c];
            if (c > 0) {
                a = std::min(a, keep[c - 1]);
                b = std::min(b, used[c - 1]);
            }
            if (r == 0 && c == 0) a = 0;
            keep[c] = a + toll[r][c];
            used[c] = std::min(b + toll[r][c], a);  // viz: town
        }
    }
    return used[m - 1];
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m;
    cin >> n >> m;
    vector<vector<int>> toll(n, vector<int>(m));
    for (auto& row : toll)
        for (int& x : row) cin >> x;
    cout << cheapestWithPass(toll) << '\n';
    return 0;
}
