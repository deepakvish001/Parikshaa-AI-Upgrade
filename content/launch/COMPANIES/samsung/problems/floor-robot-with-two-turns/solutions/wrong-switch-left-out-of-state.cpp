#include <bits/stdc++.h>
using namespace std;

struct Report {
    int row, col;
    char face;
    long long turns;
};

Report robotReport(const vector<string>& grid, long long t) {
    int R = grid.size(), C = grid[0].size();
    string flat;
    for (const string& row : grid) flat += row;
    int cell = flat.find('S'), face = 1, side = 0;
    vector<int> seen(R * C * 8, -1), states;
    vector<long long> turns{0};
    int now = 0, key = 0;
    const int dr[4] = {-1, 0, 1, 0}, dc[4] = {0, 1, 0, -1};
    while (true) {
        key = cell * 8 + face * 2 + side;
        if (now == t || seen[key] >= 0 || seen[key ^ 1] >= 0) {
            if (seen[key] < 0) key ^= 1;
            break;
        }
        seen[key] = now;
        states.push_back(key);
        int nr = cell / C + dr[face], nc = cell % C + dc[face];
        long long made = turns.back();
        if (nr < 0 || nr >= R || nc < 0 || nc >= C || flat[nr * C + nc] == '#') {
            face = (face + (side == 0 ? 1 : 3)) % 4;  // viz: turn
            side ^= 1;
            made++;
        } else {
            cell = nr * C + nc;  // viz: move
            if (flat[cell] == '*') side ^= 1;
        }
        turns.push_back(made);
        now++;
    }
    long long total = turns[now];
    if (now < t) {
        int first = seen[key], len = now - first;
        long long rounds = (t - first) / len, rest = (t - first) % len;
        total = turns[first + rest] + rounds * (turns[now] - turns[first]);
        key = states[first + rest];
    }
    cell = key / 8;
    return {cell / C + 1, cell % C + 1, "NESW"[key % 8 / 2], total};
}

int main() {
    int R, C;
    long long t;
    cin >> R >> C >> t;
    vector<string> grid(R);
    for (auto& row : grid) cin >> row;
    Report a = robotReport(grid, t);
    cout << a.row << ' ' << a.col << ' ' << a.face << ' ' << a.turns << '\n';
    return 0;
}
