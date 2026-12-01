#include <bits/stdc++.h>
using namespace std;

// The grid is stored flat, with a border of walls around it, so a cell is one number p and
// its four neighbours are p + W, p - 1, p + 1, p - W. No bounds checks are needed.
int W, endCell, best = -1, stampNow = 0;
vector<char> freeCell;  // 1 for an open cell that the current path has not used
vector<int> seen;
int steps[4];

// Flood fill from p through free cells. cnt gets the number of free cells reachable from p
// (not counting p); the return value says whether E is one of them. The fill does not go on
// past E: a path ends at E, so cells behind it are no use.
bool reach(int p, int& cnt) {
    stampNow++;
    seen[p] = stampNow;
    vector<int> stack = {p};
    cnt = 0;
    bool found = false;
    while (!stack.empty()) {
        int x = stack.back();
        stack.pop_back();
        for (int d : steps) {
            int y = x + d;
            if (freeCell[y] && seen[y] != stampNow) {
                seen[y] = stampNow;
                cnt++;
                if (y == endCell) found = true;
                else stack.push_back(y);
            }
        }
    }
    return found;
}

// The path so far has length cells, ends at p, and its cells are marked not free.
// Try every way to go on to E, and keep the longest in best.
void walk(int p, int length) {
    if (p == endCell) {
        best = max(best, length);
        return;
    }
    int cnt;
    bool found = reach(p, cnt);
    if (!found) {
        return;
    }
    if (length + cnt <= best) {
        return;
    }
    for (int d : steps) {
        int q = p + d;
        if (freeCell[q]) {
            freeCell[q] = 0;
            walk(q, length + 1);
            // BUG: the cell is never marked free again, so later paths cannot use it
        }
    }
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int rows, cols;
    cin >> rows >> cols;
    W = cols + 2;
    int size = (rows + 2) * W;
    freeCell.assign(size, 0);
    seen.assign(size, 0);
    int start = 0;
    for (int r = 0; r < rows; r++) {
        string line;
        cin >> line;
        for (int c = 0; c < cols; c++) {
            int p = (r + 1) * W + (c + 1);
            if (line[c] != '#') freeCell[p] = 1;
            if (line[c] == 'S') start = p;
            if (line[c] == 'E') endCell = p;
        }
    }
    // The four moves: down, left, right, up.
    steps[0] = W;
    steps[1] = -1;
    steps[2] = 1;
    steps[3] = -W;
    freeCell[start] = 0;
    walk(start, 1);
    cout << best << '\n';
    return 0;
}
