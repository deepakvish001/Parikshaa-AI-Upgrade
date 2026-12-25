#include <bits/stdc++.h>
using namespace std;

// floor holds one string per row. Return the number of paths that end with the light off.
long long darkWays(const vector<string>& floor) {
    const long long mod = 1000000007;
    int rows = floor.size(), cols = floor[0].size();
    vector<long long> off(cols, 0), on(cols, 0);
    for (int i = 0; i < rows; i++) {
        for (int j = 0; j < cols; j++) {
            long long a = off[j], b = on[j];
            if (i == 0 && j == 0) a = 1;
            if (j > 0) {
                a = (a + off[j - 1]) % mod;
                b = (b + on[j - 1]) % mod;
            }
            if (floor[i][j] == '#') a = b = 0;
            else if (floor[i][j] == 'S' && (i > 0 || j > 0)) swap(a, b);
            off[j] = a, on[j] = b;  // viz: cell
        }
    }
    return off[cols - 1];
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int r, c;
    cin >> r >> c;
    vector<string> floor(r);
    for (auto& row : floor) cin >> row;
    cout << darkWays(floor) << '\n';
    return 0;
}
