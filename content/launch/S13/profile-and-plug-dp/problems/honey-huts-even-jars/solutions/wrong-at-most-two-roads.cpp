#include <bits/stdc++.h>
using namespace std;

using ll = long long;

// -1 in right or down: no road can be built there. Return the smallest price or -1.
ll roadCost(int n, int m, const vector<vector<int>>& jars, const vector<vector<ll>>& right, const vector<vector<ll>>& down) {
    const ll far = 1000000000000000LL;
    int size = 1 << m;
    // bit j: a road crosses the border in column j; closed / opened: no road / a road comes from the left hut
    vector<ll> closed(size, far), opened(size);
    closed[0] = 0;
    for (int i = 0; i < n; i++) {
        fill(opened.begin(), opened.end(), far);
        for (int j = 0; j < m; j++) {
            int odd = jars[i][j] % 2;  // viz: hut
            ll r = j + 1 < m && right[i][j] >= 0 ? right[i][j] : far;
            ll d = i + 1 < n && down[i][j] >= 0 ? down[i][j] : far;
            int bit = 1 << j;
            for (int a = 0; a < size; a++) {
                if (a & bit) continue;
                int b = a | bit;
                ll same = min(closed[a], opened[b]), other = min(closed[b], opened[a]);
                if (odd) {
                    same = closed[a];
                    swap(same, other);
                }
                closed[a] = same;
                opened[b] = same + r + d;
                opened[a] = other + r;
                closed[b] = other + d;
            }
        }
    }
    return closed[0] < far ? closed[0] : -1;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m;
    cin >> n >> m;
    vector<vector<int>> jars(n, vector<int>(m));
    vector<vector<ll>> right(n, vector<ll>(m - 1)), down(n - 1, vector<ll>(m));
    for (auto& row : jars)
        for (auto& x : row) cin >> x;
    for (auto& row : right)
        for (auto& x : row) cin >> x;
    for (auto& row : down)
        for (auto& x : row) cin >> x;
    cout << roadCost(n, m, jars, right, down) << '\n';
    return 0;
}
