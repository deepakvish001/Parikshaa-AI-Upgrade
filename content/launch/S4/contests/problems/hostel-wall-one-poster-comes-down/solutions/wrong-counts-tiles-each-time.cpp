#include <bits/stdc++.h>
using namespace std;

// posters[i] is {r1, c1, r2, c2}, rows and columns from 1. Return {bare, number}.
pair<int, int> removeOne(int R, int C, const vector<array<int, 4>>& posters) {
    vector<vector<int>> diff(R + 2, vector<int>(C + 2, 0));
    for (const auto& p : posters) {
        diff[p[0]][p[1]]++;
        diff[p[0]][p[3] + 1]--;
        diff[p[2] + 1][p[1]]--;
        diff[p[2] + 1][p[3] + 1]++;
    }
    vector<vector<int>> single(R + 1, vector<int>(C + 1, 0));
    vector<int> column(C + 1, 0);
    int bare = 0;
    for (int r = 1; r <= R; r++) {
        int running = 0, marked = 0;
        for (int c = 1; c <= C; c++) {
            column[c] += diff[r][c];
            running += column[c];
            if (running == 0) bare++;
            if (running == 1) marked++;
            single[r][c] = single[r - 1][c] + marked;
        }
    }
    int best = -1, who = 0;
    for (int i = 0; i < (int)posters.size(); i++) {
        int r1 = posters[i][0], c1 = posters[i][1], r2 = posters[i][2], c2 = posters[i][3];
        int alone = 0;
        for (int r = r1; r <= r2; r++) {
            for (int c = c1; c <= c2; c++) {
                int here = single[r][c] - single[r][c - 1] - single[r - 1][c] + single[r - 1][c - 1];
                if (here == 1) alone++;
            }
        }
        if (alone > best) {
            best = alone;
            who = i + 1;
        }
    }
    return {bare + best, who};
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int R, C, k;
    cin >> R >> C >> k;
    vector<array<int, 4>> posters(k);
    for (auto& p : posters) cin >> p[0] >> p[1] >> p[2] >> p[3];
    auto [bare, who] = removeOne(R, C, posters);
    cout << bare << ' ' << who << '\n';
    return 0;
}
