#include <bits/stdc++.h>
using namespace std;

// d is the k x k table. Return the cables as {tower, tower} pairs, or an empty list when impossible.
vector<pair<int, int>> coastNetwork(int k, const vector<vector<int>>& d) {
    vector<vector<int>> path(1, vector<int>(1, 1));
    vector<pair<int, int>> cables;
    int towers = k;
    for (int x = 1; x < k; x++) {
        int dx = d[0][x], shared = 0, base = 0;
        for (int y = 1; y < x; y++) {
            int s = dx + d[0][y] - d[x][y], g = s / 2;
            if (s % 2 != 0 || g < 0 || g >= dx || g >= d[0][y]) return {};
            if (g > shared) shared = g, base = y;
        }
        vector<int> walk(path[base].begin(), path[base].begin() + shared + 1);
        for (int h = shared + 1; h <= dx; h++) {
            int tower = h == dx ? x + 1 : ++towers;
            cables.push_back({walk.back(), tower});  // viz: cable
            walk.push_back(tower);
        }
        path.push_back(walk);
    }
    for (int x = 1; x < k; x++)
        for (int y = 1; y < x; y++) {
            int g = (d[0][x] + d[0][y] - d[x][y]) / 2;
            if (path[x][g] != path[y][g] || path[x][g + 1] == path[y][g + 1]) return {};
        }
    return cables;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int k;
    cin >> k;
    vector<vector<int>> d(k, vector<int>(k));
    for (auto& row : d)
        for (int& v : row) cin >> v;
    auto cables = coastNetwork(k, d);
    if (cables.empty()) {
        cout << "NO\n";
        return 0;
    }
    cout << "YES\n" << cables.size() + 1 << '\n';
    for (auto& c : cables) cout << c.first << ' ' << c.second << '\n';
    return 0;
}
