#include <bits/stdc++.h>
using namespace std;

// beans[i][j] is the number of beans in row i, column j. Return the best total, or -1.
int bestHarvest(const vector<vector<int>>& beans, int low, int high) {
    int m = beans[0].size();
    if (low > m - 1) return -1;
    const int none = -1000000000;
    vector<vector<int>> best(m + 2, vector<int>(m + 2, none)), next = best;
    for (int a = 0; a < m; a++)
        for (int b = a + low; b < m && b - a <= high; b++) best[a + 1][b + 1] = beans[0][a] + beans[0][b];
    for (size_t i = 1; i < beans.size(); i++) {
        for (int a = 0; a < m; a++) {
            for (int b = a + low; b < m && b - a <= high; b++) {
                int top = none;
                for (int x = 0; x <= 2; x++)
                    for (int y = 0; y <= 2; y++) top = max(top, best[a + x][b + y]);
                next[a + 1][b + 1] = top + beans[i][a] + beans[i][b];  // viz: pair
            }
        }
        best = next;
    }
    int answer = -1;
    for (int a = 0; a < m; a++)
        for (int b = a + low; b < m && b - a <= high; b++) answer = max(answer, best[a + 1][b + 1]);
    return answer;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m, low, high;
    cin >> n >> m >> low >> high;
    vector<vector<int>> beans(n, vector<int>(m));
    for (auto& row : beans)
        for (int& x : row) cin >> x;
    cout << bestHarvest(beans, low, high) << '\n';
    return 0;
}
