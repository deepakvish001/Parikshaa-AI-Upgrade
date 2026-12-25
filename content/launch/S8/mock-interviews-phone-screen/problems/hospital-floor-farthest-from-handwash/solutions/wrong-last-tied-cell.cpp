#include <bits/stdc++.h>
using namespace std;

// grid has r strings. Return {row, column, steps}, rows and columns from 1.
array<int, 3> farthestSpot(int r, int c, const vector<string>& grid) {
    int wide = c + 2;
    string flat(wide, '#');
    for (const string& row : grid) flat += "#" + row + "#";
    flat += string(wide, '#');
    int total = flat.size();
    vector<int> dist(total, -1), queue;
    for (int p = 0; p < total; p++) {
        if (flat[p] == 'H') {
            dist[p] = 0;
            queue.push_back(p);
        }
    }
    for (size_t head = 0; head < queue.size(); head++) {
        int p = queue[head];
        for (int q : {p - 1, p + 1, p - wide, p + wide}) {
            if (flat[q] != '#' && dist[q] < 0) {
                dist[q] = dist[p] + 1;
                queue.push_back(q);  // viz: reach
            }
        }
    }
    int worst = -1;
    array<int, 3> answer = {0, 0, 0};
    for (int p = 0; p < total; p++) {
        if (flat[p] != '.') continue;
        int value = dist[p] >= 0 ? dist[p] : total;
        if (value >= worst) {
            worst = value;
            answer = {p / wide, p % wide, dist[p]};
        }
    }
    return answer;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int r, c;
    cin >> r >> c;
    vector<string> grid(r);
    for (string& row : grid) cin >> row;
    array<int, 3> answer = farthestSpot(r, c, grid);
    cout << answer[0] << ' ' << answer[1] << ' ' << answer[2] << '\n';
    return 0;
}
