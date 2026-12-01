#include <bits/stdc++.h>
using namespace std;

int n, m;
vector<vector<int>> g;

int walk(long long k) {
    // The 4 boundaries of the part of the field that is not visited yet (0-based, inclusive).
    int top = 0, bottom = n - 1, left = 0, right = m - 1;
    long long seen = 0;  // cells visited so far
    while (top <= bottom && left <= right) {
        for (int j = left; j <= right; j++) {  // top row, left to right
            seen++;
            if (seen == k)
                return g[top][j];  // viz: found
        }
        top++;  // viz: top
        for (int i = top; i <= bottom; i++) {  // right column, top to bottom
            seen++;
            if (seen == k)
                return g[i][right];  // viz: found
        }
        right--;  // viz: right
        if (top <= bottom) {  // a bottom row is still left (not the row we just walked)
            for (int j = right; j >= left; j--) {  // bottom row, right to left
                seen++;
                if (seen == k)
                    return g[bottom][j];  // viz: found
            }
            bottom--;  // viz: bottom
        }
        if (left <= right) {  // a left column is still left (not the column we just walked)
            for (int i = bottom; i >= top; i--) {  // left column, bottom to top
                seen++;
                if (seen == k)
                    return g[i][left];  // viz: found
            }
            left++;  // viz: left
        }
    }
    return -1;  // the field has fewer than k cells
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    long long k;
    cin >> n >> m >> k;
    g.assign(n, vector<int>(m));
    for (int i = 0; i < n; i++)
        for (int j = 0; j < m; j++) cin >> g[i][j];
    cout << walk(k) << "\n";
    return 0;
}
