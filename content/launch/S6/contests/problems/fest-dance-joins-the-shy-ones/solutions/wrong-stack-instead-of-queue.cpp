#include <bits/stdc++.h>
using namespace std;

// ground is the list of rows. Return {dancers, last minute}.
pair<int, int> danceFloor(const vector<string>& ground) {
    int r = ground.size(), c = ground[0].size(), w = c + 2;
    string cell(w * (r + 2), '.');
    for (int i = 0; i < r; i++) cell.replace((i + 1) * w + 1, c, ground[i]);
    vector<int> need(cell.size(), 0), minute(cell.size(), 0), seen(cell.size(), 0), order;
    for (int u = 0; u < (int)cell.size(); u++) {
        if (cell[u] == 'D') order.push_back(u);
        else if (cell[u] != '.') need[u] = cell[u] - '0';
    }
    vector<int> todo = order;
    while (!todo.empty()) {
        int u = todo.back();
        todo.pop_back();
        for (int v : {u - w, u - 1, u + 1, u + w}) {
            if (need[v]) {
                seen[v]++;  // viz: tell
                if (seen[v] == need[v]) {
                    minute[v] = minute[u] + 1;
                    order.push_back(v);
                    todo.push_back(v);
                }
            }
        }
    }
    return {(int)order.size(), order.empty() ? 0 : minute[order.back()]};
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int r, c;
    cin >> r >> c;
    vector<string> ground(r);
    for (auto& row : ground) cin >> row;
    auto [dancers, last] = danceFloor(ground);
    cout << dancers << ' ' << last << '\n';
    return 0;
}
