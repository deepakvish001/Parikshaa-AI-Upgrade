#include <bits/stdc++.h>
using namespace std;

// Mistake: reads a block as "x1 y1 x2 y2" with x as the column, so it looks up P[column][row].
// On a square hall it answers the mirrored block; when n and m differ it even reads cells that
// were never filled (they stay 0 in this static table).
static int P[1001][1001];

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m, q;
    cin >> n >> m >> q;
    for (int i = 1; i <= n; i++) {
        string row;
        cin >> row;
        for (int j = 1; j <= m; j++)
            P[i][j] = (row[j - 1] == '.') + P[i - 1][j] + P[i][j - 1] - P[i - 1][j - 1];
    }
    string out;
    for (int k = 0; k < q; k++) {
        int x1, y1, x2, y2;  // really r1 c1 r2 c2
        cin >> x1 >> y1 >> x2 >> y2;
        int free = P[y2][x2] - P[y1 - 1][x2] - P[y2][x1 - 1] + P[y1 - 1][x1 - 1];
        out += to_string(free);
        out += '\n';
    }
    cout << out;
    return 0;
}
