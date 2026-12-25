#include <bits/stdc++.h>
using namespace std;

// grid holds equal-length rows. Return the fewest pushes, or -1.
int fewestPushes(const vector<string>& grid) {
    int width = grid[0].size() + 2;
    string text(width, '#');
    for (const string& row : grid) text += "#" + row + "#";
    text += string(width, '#');
    int goal = text.find('T');
    int steps[4] = {-width, width, -1, 1};
    vector<char> seen(text.size() * 4, 0);
    queue<array<int, 3>> q;
    q.push({(int)text.find('B'), (int)text.find('S'), 0});
    while (!q.empty()) {
        auto [crate, man, pushes] = q.front();  // viz: take
        q.pop();
        vector<char> reach(text.size(), 0);
        reach[man] = 1;
        vector<int> todo = {man};
        while (!todo.empty()) {
            int at = todo.back();
            todo.pop_back();
            for (int d : steps) {
                int to = at + d;
                if (!reach[to] && text[to] != '#' && to != crate) {
                    reach[to] = 1;
                    todo.push_back(to);
                }
            }
        }
        for (int k = 0; k < 4; k++) {
            int d = steps[k], to = crate + d;
            if (reach[crate - d] && text[to] != '#' && !seen[to * 4 + k]) {
                if (to == goal) return pushes + 1;  // viz: goal
                seen[to * 4 + k] = 1;
                q.push({to, crate, pushes + 1});  // viz: push
            }
        }
    }
    return -1;
}

int main() {
    int r, c;
    cin >> r >> c;
    vector<string> grid(r);
    for (string& row : grid) cin >> row;
    cout << fewestPushes(grid) << '\n';
    return 0;
}
