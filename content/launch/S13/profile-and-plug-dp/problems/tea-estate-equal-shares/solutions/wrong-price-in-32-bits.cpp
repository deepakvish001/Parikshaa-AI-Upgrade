#include <bits/stdc++.h>
using namespace std;

using ll = long long;

// Return the smallest total price, or -1.
ll fenceCost(int n, int m, int k, const vector<string>& estate, const vector<vector<ll>>& right, const vector<vector<ll>>& down) {
    // a state has 6 bits for each column: the label of its unfinished share and the size of that share
    unordered_map<ll, ll> best = {{0, 0}}, after;
    int label[6], size[6], row[6], beds[6];
    // put a new cell of share x with s beds at column j; shares x and y become one
    auto put = [&](int j, int x, int y, int s, ll price) {
        for (int c = 0; c < m; c++) {
            bool mine = label[c] && (label[c] == x || label[c] == y);
            row[c] = c == j ? x : mine ? x : label[c];
            beds[c] = c == j || mine ? s : size[c];
        }
        int name[10] = {0}, used = 0;
        ll to = 0;
        for (int c = 0; c < m; c++) {
            if (row[c] == 0 || beds[c] == k) continue;
            if (!name[row[c]]) name[row[c]] = ++used;
            to |= (ll)(name[row[c]] << 3 | beds[c]) << (6 * c);
        }
        auto it = after.emplace(to, price).first;
        it->second = min(it->second, price);
    };
    for (int i = 0; i < n; i++) {
        for (int j = 0; j < m; j++) {
            ll a = j && estate[i][j - 1] == '.' ? right[i][j - 1] : 0;
            ll b = i && estate[i - 1][j] == '.' ? down[i - 1][j] : 0;
            after.clear();
            for (auto [state, price] : best) {
                for (int c = 0; c < m; c++) {
                    size[c] = state >> (6 * c) & 7;
                    label[c] = state >> (6 * c + 3) & 7;
                }
                int up = label[j], left = j ? label[j - 1] : 0;
                bool leaves = up > 0;
                for (int c = 0; c < m; c++)
                    if (c != j && label[c] == up) leaves = false;
                if (estate[i][j] == '#') {
                    if (!leaves) put(j, 0, 0, 0, price);
                    continue;
                }
                if (!leaves) put(j, 9, 9, 1, price + a + b);
                if (up && up == left) {
                    if (size[j] < k) put(j, up, up, size[j] + 1, price);
                    continue;
                }
                if (up && size[j] < k) put(j, up, up, size[j] + 1, price + a);
                if (left && !leaves && size[j - 1] < k) put(j, left, left, size[j - 1] + 1, price + b);
                if (up && left && size[j] + size[j - 1] < k) put(j, up, left, size[j] + size[j - 1] + 1, price);
            }
            swap(best, after);  // viz: cell
        }
    }
    return best.count(0) ? (int)best[0] : -1;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m, k;
    cin >> n >> m >> k;
    vector<string> estate(n);
    for (auto& row : estate) cin >> row;
    vector<vector<ll>> right(n, vector<ll>(m - 1)), down(n - 1, vector<ll>(m));
    for (auto& row : right)
        for (auto& x : row) cin >> x;
    for (auto& row : down)
        for (auto& x : row) cin >> x;
    cout << fenceCost(n, m, k, estate, right, down) << '\n';
    return 0;
}
