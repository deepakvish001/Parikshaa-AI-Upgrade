#include <bits/stdc++.h>
using namespace std;

// The grid with a border of walls, as one flat array: cell (i, j) is at (i + 1) * W + (j + 1).
int W, startCell, endCell, best, stampNow;
vector<char> freeCell;
vector<int> colourOf, mark;
int steps[4];

// Flood fill from p over free cells not on the path: how many of each colour, and is E reached?
bool bound(int p, int count[2]) {
    stampNow++;
    mark[p] = stampNow;
    vector<int> stack = {p};
    count[0] = count[1] = 0;
    bool reachEnd = false;
    while (!stack.empty()) {
        int q = stack.back();
        stack.pop_back();
        for (int d : steps) {
            int x = q + d;
            if (freeCell[x] && mark[x] != stampNow) {
                mark[x] = stampNow;
                count[colourOf[x]]++;
                if (x == endCell) reachEnd = true;
                stack.push_back(x);
            }
        }
    }
    return reachEnd;
}

// The path ends at p and has length cells; p is not marked yet.
void walk(int p, int length) {
    if (p == endCell) {
        if (length > best) best = length;
        return;
    }
    int count[2];
    bool reachEnd = bound(p, count);
    // Prune 1: E is cut off, so this path can never finish.
    if (!reachEnd) return;
    // Prune 2: even using every reachable cell, the path cannot beat best.
    // The next cells alternate colours, starting with the colour other than p's.
    int other = count[1 - colourOf[p]], same = count[colourOf[p]];
    int more = min(other, same + 1) + min(same, other);
    if ((more % 2 == 1) != (colourOf[endCell] != colourOf[p])) more--;
    if (length + more <= best) return;
    freeCell[p] = 0;  // choose: mark p as used
    for (int d : steps)
        if (freeCell[p + d]) walk(p + d, length + 1);  // explore
    // BUG: no unchoose; p stays marked, so later paths can never pass through it.
}

int longestPath(const vector<string>& rows) {
    int r = rows.size(), c = rows[0].size();
    W = c + 2;
    freeCell.assign((r + 2) * W, 0);
    colourOf.assign((r + 2) * W, 0);
    mark.assign((r + 2) * W, 0);
    stampNow = 0;
    for (int i = 0; i < r; i++)
        for (int j = 0; j < c; j++) {
            int p = (i + 1) * W + (j + 1);
            freeCell[p] = rows[i][j] != '#';
            colourOf[p] = (i + j) % 2;
            if (rows[i][j] == 'S') startCell = p;
            if (rows[i][j] == 'E') endCell = p;
        }
    steps[0] = -W; steps[1] = W; steps[2] = -1; steps[3] = 1;
    best = -1;
    walk(startCell, 1);
    return best;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int t;
    cin >> t;
    while (t--) {
        int r, c;
        cin >> r >> c;
        vector<string> rows(r);
        for (auto& row : rows) cin >> row;
        cout << longestPath(rows) << '\n';
    }
    return 0;
}
