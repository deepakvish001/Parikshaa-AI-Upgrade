#include <bits/stdc++.h>
using namespace std;

// distance from all the start cells, moving only over cells that are not blocked
vector<int> spread(const string& text, int width, vector<int> todo, const string& blocked) {
    vector<int> dist(text.size(), text.size());
    for (int at : todo) dist[at] = 0;
    for (size_t head = 0; head < todo.size(); head++) {
        int at = todo[head];
        for (int d : {-width, width, -1, 1}) {
            int to = at + d;
            if (dist[to] == (int)text.size() && blocked.find(text[to]) == string::npos) {
                dist[to] = dist[at] + 1;
                todo.push_back(to);
            }
        }
    }
    return dist;
}

// grid holds equal-length rows. Return the longest wait, -1 or 1000000000.
int longestWait(const vector<string>& grid) {
    int width = grid[0].size() + 2;
    string text(width, '#');
    for (const string& row : grid) text += "#" + row + "#";
    text += string(width, '#');
    int never = text.size();
    int start = text.find('S'), goal = text.find('E');
    vector<int> burning;
    for (int at = 0; at < never; at++)
        if (text[at] == 'F') burning.push_back(at);
    vector<int> fire = spread(text, width, burning, "#");
    vector<int> walk = spread(text, width, {start}, "#F");
    if (walk[goal] == never) return -1;
    if (fire[goal] == never) return 1000000000;
    int slack = fire[goal] - walk[goal];  // viz: slack
    if (slack < 0) return -1;
    vector<int> when(never, -1), todo;
    when[start] = slack;
    if (fire[start] > slack) todo.push_back(start);
    for (size_t head = 0; head < todo.size(); head++) {
        int at = todo[head];
        int minute = when[at] + 1;  // viz: walk
        for (int d : {-width, width, -1, 1}) {
            int to = at + d;
            if (text[to] == '#' || when[to] >= 0) continue;
            if (to == goal && fire[to] >= minute) return slack;  // viz: out
            if (fire[to] > minute) {
                when[to] = minute;
                todo.push_back(to);
            }
        }
    }
    return slack - 1;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int r, c;
    cin >> r >> c;
    vector<string> grid(r);
    for (string& row : grid) cin >> row;
    cout << longestWait(grid) << '\n';
    return 0;
}
