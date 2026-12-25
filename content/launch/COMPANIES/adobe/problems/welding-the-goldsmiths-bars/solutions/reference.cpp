#include <bits/stdc++.h>
using namespace std;

// Return the fewest bars that can be left after welding.
int fewestBars(const vector<int>& grade) {
    int n = grade.size();
    // can[l][r] has bit v set when the bars l..r can become one bar of grade v
    vector<vector<int>> can(n, vector<int>(n, 0));
    for (int l = n - 1; l >= 0; l--) {
        can[l][l] = 1 << grade[l];
        for (int r = l + 1; r < n; r++) {
            int got = 0;
            for (int m = l; m < r; m++) {
                int a = can[l][m], b = can[m + 1][r];
                got |= ((a & b) | (a & (b << 1)) | ((a << 1) & b)) << 1;
            }
            can[l][r] = got;
        }
    }
    vector<int> best(n + 1, 0);
    for (int l = n - 1; l >= 0; l--) {
        best[l] = n;
        for (int r = l; r < n; r++)
            if (can[l][r] && 1 + best[r + 1] < best[l]) best[l] = 1 + best[r + 1];  // viz: cut
    }
    return best[0];
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<int> grade(n);
    for (int& g : grade) cin >> g;
    cout << fewestBars(grade) << '\n';
    return 0;
}
