#include <bits/stdc++.h>
using namespace std;

// rows holds n strings of # and . . Return {shapes, most}.
pair<int, int> patchShapes(const vector<string>& rows) {
    int n = rows.size(), m = rows[0].size();
    vector<char> seen(n * m, 0);
    map<vector<long long>, int> groups;
    const int dr[4] = {1, -1, 0, 0}, dc[4] = {0, 0, 1, -1};
    int most = 0;
    for (int start = 0; start < n * m; start++) {
        if (seen[start] || rows[start / m][start % m] != '#') continue;
        seen[start] = 1;
        vector<int> patch = {start};
        for (size_t head = 0; head < patch.size(); head++) {
            int v = patch[head];
            for (int d = 0; d < 4; d++) {
                int a = v / m + dr[d], b = v % m + dc[d];
                if (a >= 0 && a < n && b >= 0 && b < m && rows[a][b] == '#' && !seen[a * m + b]) {
                    seen[a * m + b] = 1;
                    patch.push_back(a * m + b);  // viz: grow
                }
            }
        }
        vector<pair<int, int>> points;
        for (int v : patch) points.push_back({v / m, v % m});
        vector<long long> name;
        for (int turn = 0; turn < 4; turn++) {
            int lowR = INT_MAX, lowC = INT_MAX;
            for (auto& p : points) {
                lowR = min(lowR, p.first);
                lowC = min(lowC, p.second);
            }
            vector<long long> form;
            for (auto& p : points) form.push_back((p.first - lowR) * 1000000LL + p.second - lowC);
            sort(form.begin(), form.end());
            if (turn == 0 || form < name) name = form;
            for (auto& p : points) p = {p.second, -p.first};
        }
        most = max(most, ++groups[name]);
    }
    return {(int)groups.size(), most};
}

int main() {
    int n, m;
    cin >> n >> m;
    vector<string> rows(n);
    for (auto& row : rows) cin >> row;
    auto [shapes, most] = patchShapes(rows);
    cout << shapes << ' ' << most << '\n';
    return 0;
}
