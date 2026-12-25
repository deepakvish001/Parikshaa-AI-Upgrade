#include <bits/stdc++.h>
using namespace std;

int mostBricks(const vector<vector<int>>& yard, int k) {
    const int NONE = -1000000000;
    int rows = yard.size(), cols = yard[0].size();
    vector<vector<int>> right(cols, vector<int>(k + 1, NONE)), down = right;
    for (int i = 0; i < rows; i++) {
        for (int j = 0; j < cols; j++) {
            int here = yard[i][j];
            if (i == 0 && j == 0) {
                right[j][0] = down[j][0] = here;
                continue;
            }
            vector<int> newRight(k + 1, NONE), newDown(k + 1, NONE);
            for (int t = 0; t <= k; t++) {
                if (j) newRight[t] = max(right[j - 1][t], t ? down[j - 1][t - 1] : NONE) + here;
                if (i) newDown[t] = max(down[j][t], t ? right[j][t - 1] : NONE) + here;
            }
            right[j] = newRight, down[j] = newDown;  // viz: cell
        }
    }
    int answer = -1;
    for (int t = 0; t <= k; t++) answer = max(answer, max(right[cols - 1][t], down[cols - 1][t]));
    return answer;
}

int main() {
    int r, c, k;
    cin >> r >> c >> k;
    vector<vector<int>> yard(r, vector<int>(c));
    for (auto& row : yard) for (int& x : row) cin >> x;
    cout << mostBricks(yard, k) << '\n';
    return 0;
}
