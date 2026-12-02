#include <bits/stdc++.h>
using namespace std;

// Mistake: makes the 3 other squares of each group copy the colour of the square in the top-left
// quarter, instead of repainting the minority. A group with 3 dark squares and a light one in the
// top-left quarter then costs 3 repaints instead of 1.
int main() {
    int n;
    cin >> n;
    vector<string> g(n);
    for (auto &row : g) cin >> row;
    long long total = 0;
    int h = n / 2;
    for (int i = 0; i < (n + 1) / 2; i++)
        for (int j = 0; j < h; j++) {
            char c = g[i][j];
            total += (g[j][n - 1 - i] != c) + (g[n - 1 - i][n - 1 - j] != c) + (g[n - 1 - j][i] != c);
        }
    cout << total << "\n";
    return 0;
}
