#include <bits/stdc++.h>
using namespace std;

pair<int, int> busiestDesk(const vector<string>& grid) {
    int r = grid.size(), c = grid[0].size(), wide = c + 2;
    string cells(wide, '#');
    for (const string& row : grid) cells += "#" + row + "#";
    cells += string(wide, '#');
    vector<int> owner(cells.size(), 0), queue;
    for (int i = 0; i < (int)cells.size(); i++)
        if (cells[i] == 'D') {
            queue.push_back(i);
            owner[i] = queue.size();
        }
    int desks = queue.size();
    for (size_t head = 0; head < queue.size(); head++) {
        int at = queue[head];
        vector<int> stack = {at};
        while (!stack.empty() && head < (size_t)desks) {
            int from = stack.back();
            stack.pop_back();
            for (int to : {from - wide, from - 1, from + 1, from + wide})
                if (owner[to] == 0 && cells[to] == '.') {
                    owner[to] = owner[at];
                    queue.push_back(to);
                    stack.push_back(to);
                }
        }
        int number = owner[at];  // viz: take
        for (int nxt : {at - wide, at - 1, at + 1, at + wide})
            if (owner[nxt] == 0 && cells[nxt] == '.') {
                owner[nxt] = number;
                queue.push_back(nxt);
            }
    }
    vector<int> total(desks + 1, 0);
    for (int at : queue) total[owner[at]]++;
    int best = max_element(total.begin(), total.end()) - total.begin();
    return {best, total[best]};
}

int main() {
    int r, c;
    cin >> r >> c;
    vector<string> grid(r);
    for (string& row : grid) cin >> row;
    auto [desk, cells] = busiestDesk(grid);
    cout << desk << ' ' << cells << '\n';
    return 0;
}
