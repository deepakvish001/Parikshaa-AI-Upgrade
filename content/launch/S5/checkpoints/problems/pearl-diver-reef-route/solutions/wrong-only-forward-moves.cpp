#include <bits/stdc++.h>
using namespace std;

static void swim(const vector<string>& reef, vector<vector<bool>>& used, int i, int j, int left, int got, int& best) {
    int rows = reef.size(), cols = reef[0].size();
    got += reef[i][j] - '0';  // viz: swim
    if (i == rows - 1 && j == cols - 1) {
        if (got > best) best = got;
        return;
    }
    used[i][j] = true;
    const int di[4] = {0, 1, 0, -1}, dj[4] = {1, 0, -1, 0};
    for (int d = 0; d < 2; d++) {
        int a = i + di[d], b = j + dj[d];
        if (a < 0 || a >= rows || b < 0 || b >= cols || used[a][b] || reef[a][b] == '#') continue;
        if (rows - 1 - a + cols - 1 - b <= left - 1) swim(reef, used, a, b, left - 1, got, best);
    }
    used[i][j] = false;
}

// reef holds the rows. Return the most pearls, or -1.
int mostPearls(const vector<string>& reef, int t) {
    int rows = reef.size(), cols = reef[0].size();
    vector<vector<bool>> used(rows, vector<bool>(cols, false));
    int best = -1;
    if (rows - 1 + cols - 1 <= t) swim(reef, used, 0, 0, t, 0, best);
    return best;
}

int main() {
    int r, c, t;
    cin >> r >> c >> t;
    vector<string> reef(r);
    for (auto& row : reef) cin >> row;
    cout << mostPearls(reef, t) << '\n';
    return 0;
}
