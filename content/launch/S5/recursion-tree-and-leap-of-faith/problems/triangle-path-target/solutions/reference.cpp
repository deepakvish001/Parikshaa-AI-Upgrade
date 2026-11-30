#include <bits/stdc++.h>
using namespace std;

vector<vector<int>> tri;
int lastRow;

// need is what the numbers from this cell to the bottom must add up to.
long long ways(int row, int col, int need) {
    int leftOver = need - tri[row][col];
    // Base case: the bottom row. The path ends here, so it counts only if nothing is left over.
    if (row == lastRow) {
        long long found = (leftOver == 0) ? 1 : 0;  // viz: leaf
        return found;
    }
    // Leap of faith: each call counts the paths from one lower neighbour that use up leftOver.
    long long downLeft = ways(row + 1, col, leftOver);
    long long downRight = ways(row + 1, col + 1, leftOver);
    long long total = downLeft + downRight;  // viz: combine
    return total;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int t;
    cin >> t;
    string out;
    while (t--) {
        int r, s;
        cin >> r >> s;
        tri.assign(r, vector<int>());
        for (int i = 0; i < r; i++) {
            tri[i].resize(i + 1);
            for (int j = 0; j <= i; j++) cin >> tri[i][j];
        }
        lastRow = r - 1;
        out += to_string(ways(0, 0, s));
        out += '\n';
    }
    cout << out;
    return 0;
}
