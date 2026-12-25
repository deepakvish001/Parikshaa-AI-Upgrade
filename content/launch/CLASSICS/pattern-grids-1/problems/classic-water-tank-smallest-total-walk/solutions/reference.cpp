#include <bits/stdc++.h>
using namespace std;

// grid holds equal-length rows. Return the smallest sum, or -1.
int tankWalk(const vector<string>& grid) {
    int width = grid[0].size() + 2;
    string text(width, '#');
    for (const string& row : grid) text += "#" + row + "#";
    text += string(width, '#');
    int cells = text.size(), houses = 0;
    vector<int> total(cells, 0), reached(cells, 0);
    for (int house = 0; house < cells; house++) {
        if (text[house] != 'H') continue;
        houses++;
        vector<char> seen(cells, 0);
        vector<int> layer = {house};  // viz: house
        int stepsTaken = 0;
        while (!layer.empty()) {
            stepsTaken++;
            vector<int> following;
            for (int at : layer)
                for (int d : {-width, width, -1, 1}) {
                    int to = at + d;
                    if (!seen[to] && text[to] == '.') {
                        seen[to] = 1;
                        total[to] += stepsTaken;
                        reached[to]++;
                        following.push_back(to);
                    }
                }
            layer = following;
        }
    }
    int best = -1;
    for (int at = 0; at < cells; at++)
        if (text[at] == '.' && reached[at] == houses && (best < 0 || total[at] < best))
            best = total[at];  // viz: best
    return best;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int r, c;
    cin >> r >> c;
    vector<string> grid(r);
    for (string& row : grid) cin >> row;
    cout << tankWalk(grid) << '\n';
    return 0;
}
