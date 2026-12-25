#include <bits/stdc++.h>
using namespace std;

// friends and partners are lists of pairs {x, y}, members count from 1. Return the circle.
vector<int> seatCircle(int n, const vector<pair<int, int>>& friends, const vector<pair<int, int>>& partners) {
    int need = n + partners.size(), never = n * n;
    vector<vector<int>> since(n + 1, vector<int>(n + 1, never));  // 0: friends today, t: since introduction t
    vector<int> known(n + 1, 0);
    for (auto [x, y] : friends) {
        since[x][y] = since[y][x] = 0;
        known[x]++;
        known[y]++;
    }
    vector<pair<int, int>> meetings;
    vector<int> todo;
    vector<char> waiting(n + 1, 1);
    for (int x = 1; x <= n; x++) todo.push_back(x);
    while (!todo.empty()) {
        int x = todo.back();
        todo.pop_back();
        waiting[x] = 0;
        for (int y = 1; y <= n; y++) {
            if (y == x || since[x][y] != never || known[x] + known[y] < need) continue;
            meetings.push_back({x, y});
            since[x][y] = since[y][x] = meetings.size();
            for (int z : {x, y}) {
                known[z]++;
                if (!waiting[z]) {
                    waiting[z] = 1;
                    todo.push_back(z);
                }
            }
        }
    }

    vector<vector<int>> beside(n + 1);
    vector<vector<char>> tied(n + 1, vector<char>(n + 1, 0));
    for (auto [x, y] : partners) {
        beside[x].push_back(y);
        beside[y].push_back(x);
        tied[x][y] = tied[y][x] = 1;
    }
    vector<int> circle;
    vector<char> seated(n + 1, 0);
    for (int start = 1; start <= n; start++) {
        int x = start;
        if (beside[x].size() == 2) continue;
        while (x && !seated[x]) {
            seated[x] = 1;
            circle.push_back(x);
            int after = 0;
            for (int z : beside[x]) if (!seated[z]) after = z;
            x = after;
        }
    }

    for (int round = 0, fixed = 1; round < 3 * n && fixed; round++) {
        fixed = 0;
        for (int i = 0; i < n && !fixed; i++) {
            int u = circle[(i + n - 1) % n], v = circle[i];
            if (since[u][v] == 0) continue;
            vector<int> line = circle;
            rotate(line.begin(), line.begin() + i, line.end());
            for (int j = 0; j + 1 < n; j++) {
                if (since[line[j]][u] || since[line[j + 1]][v] || tied[line[j]][line[j + 1]]) continue;
                reverse(line.begin(), line.begin() + j + 1);
                circle = line;
                fixed = 1;
                break;
            }
        }
    }
    for (int t = 0; t > 0; t--) {
        auto [v, u] = meetings[t - 1];
        int i = find(circle.begin(), circle.end(), v) - circle.begin();  // viz: undo
        if (circle[(i + n - 1) % n] != u) {
            swap(u, v);
            i = find(circle.begin(), circle.end(), v) - circle.begin();
        }
        if (circle[(i + n - 1) % n] == u) {
            rotate(circle.begin(), circle.begin() + i, circle.end());
            int j = 0;
            while (since[circle[j]][u] >= t || since[circle[j + 1]][v] >= t || tied[circle[j]][circle[j + 1]]) j++;
            reverse(circle.begin(), circle.begin() + j + 1);
        }
    }
    return circle;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m, q;
    cin >> n >> m >> q;
    vector<pair<int, int>> friends(m), partners(q);
    for (auto& p : friends) cin >> p.first >> p.second;
    for (auto& p : partners) cin >> p.first >> p.second;
    for (int x : seatCircle(n, friends, partners)) cout << x << ' ';
    cout << '\n';
    return 0;
}
