#include <bits/stdc++.h>
using namespace std;

// floor holds the rows. Return the fewest rolls to stand on T with the lid up, or -1.
int fewestRolls(const vector<string>& floorRows) {
    int r = floorRows.size(), c = floorRows[0].size();
    string grid;
    for (const string& row : floorRows) grid += row;
    const int di[4] = {-1, 0, 1, 0}, dj[4] = {0, 1, 0, -1};
    vector<int> d(5 * r * c, -1);
    int start = 5 * grid.find('S');
    d[start] = 0;
    vector<int> order = {start};
    for (size_t head = 0; head < order.size(); head++) {
        int state = order[head], cell = state / 5, lid = state % 5;
        if (lid == 0 && grid[cell] == 'T') return d[state];
        for (int k = 0; k < 4; k++) {
            int x = cell / c + di[k], y = cell % c + dj[k];
            if (lid == k + 1 || x < 0 || x >= r || y < 0 || y >= c || grid[x * c + y] == '#') continue;
            int turned = lid == 0 ? k + 1 : lid == (k + 2) % 4 + 1 ? 0 : lid;
            int nxt = 5 * (x * c + y) + turned;
            int base = 5 * (x * c + y);
            if (*max_element(d.begin() + base, d.begin() + base + 5) < 0) {
                d[nxt] = d[state] + 1;  // viz: roll
                order.push_back(nxt);
            }
        }
    }
    return -1;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int r, c;
    cin >> r >> c;
    vector<string> rows(r);
    for (auto& row : rows) cin >> row;
    cout << fewestRolls(rows) << '\n';
    return 0;
}
