#include <bits/stdc++.h>
using namespace std;

// grid has n strings of length m. Return the fewest cells to fill.
int minFill(int n, int m, const vector<string>& grid) {
    string flat;
    for (const string& row : grid) flat += row;
    auto around = [&](int cell) {
        int r = cell / m, c = cell % m;
        return array<int, 4>{r > 0 ? cell - m : -1, r < n - 1 ? cell + m : -1, c > 0 ? cell - 1 : -1, c < m - 1 ? cell + 1 : -1};
    };
    int start = (int)flat.find('L');
    vector<char> seen(n * m, 0);
    seen[start] = 1;
    vector<int> ring = {start};
    for (size_t i = 0; i < ring.size(); i++) {
        for (int to : around(ring[i])) {
            if (to >= 0 && flat[to] == 'L' && !seen[to]) {
                seen[to] = 1;
                ring.push_back(to);
            }
        }
    }
    int steps = 0;
    while (!ring.empty()) {
        vector<int> wider;
        for (int cell : ring) {
            for (int to : around(cell)) {
                if (to >= 0 && !seen[to]) {
                    if (flat[to] == 'L') return steps;
                    seen[to] = 1;  // viz: spread
                    wider.push_back(to);
                }
            }
        }
        ring = wider;
        steps++;
    }
    return steps;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m;
    cin >> n >> m;
    vector<string> grid(n);
    for (string& row : grid) cin >> row;
    cout << minFill(n, m, grid) << '\n';
    return 0;
}
