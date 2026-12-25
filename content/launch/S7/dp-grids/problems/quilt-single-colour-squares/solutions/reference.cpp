#include <bits/stdc++.h>
using namespace std;

// quilt[i] is row i as a string. Return the number of plain square pieces.
long long countSquares(const vector<string>& quilt) {
    int m = quilt[0].size();
    long long total = 0;
    vector<int> above(m, 0), side(m, 1);
    for (size_t i = 0; i < quilt.size(); i++) {
        for (int j = 0; j < m; j++) {
            char colour = quilt[i][j];
            side[j] = 1;
            if (i > 0 && j > 0 && quilt[i][j - 1] == colour && quilt[i - 1][j] == colour && quilt[i - 1][j - 1] == colour)
                side[j] = 1 + min({side[j - 1], above[j], above[j - 1]});
            total += side[j];  // viz: patch
        }
        above = side;
    }
    return total;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m;
    cin >> n >> m;
    vector<string> quilt(n);
    for (auto& row : quilt) cin >> row;
    cout << countSquares(quilt) << '\n';
    return 0;
}
