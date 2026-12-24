#include <bits/stdc++.h>
using namespace std;

// grid holds the rows. Return the fewest right turns, or -1.
int fewestRightTurns(const vector<string>& grid) {
    int r = grid.size(), c = grid[0].size();
    string flat;
    for (const string& row : grid) flat += row;
    int start = flat.find('S'), end = flat.find('T');
    const int dx[4] = {-1, 0, 1, 0}, dy[4] = {0, 1, 0, -1};
    const int turns[3] = {0, 3, 1}, prices[3] = {0, 0, 1};
    vector<int> d(4 * r * c, 1000000000);
    deque<int> line;
    for (int h = 0; h < 4; h++) {
        d[start * 4 + h] = 0;
        line.push_back(start * 4 + h);
    }
    while (!line.empty()) {
        int state = line.front();
        line.pop_front();
        int cell = state / 4, h = state % 4, i = cell / c, j = cell % c;
        for (int k = 0; k < 3; k++) {
            int nh = (h + turns[k]) % 4, x = i + dx[nh], y = j + dy[nh];
            if (x < 0 || x >= r || y < 0 || y >= c || flat[x * c + y] == '#') continue;
            int nxt = (x * c + y) * 4 + nh;
            if (d[state] + prices[k] < d[nxt]) {
                d[nxt] = d[state] + prices[k];  // viz: drive
                if (prices[k]) line.push_back(nxt);
                else line.push_front(nxt);
            }
        }
    }
    int best = *min_element(d.begin() + end * 4, d.begin() + end * 4 + 4);
    return best < 1000000000 ? best : -1;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int r, c;
    cin >> r >> c;
    vector<string> grid(r);
    for (auto& row : grid) cin >> row;
    cout << fewestRightTurns(grid) << '\n';
    return 0;
}
