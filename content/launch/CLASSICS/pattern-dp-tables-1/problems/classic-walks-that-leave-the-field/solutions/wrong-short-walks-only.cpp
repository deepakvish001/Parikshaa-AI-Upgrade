#include <bits/stdc++.h>
using namespace std;

// r and c are numbered from 1. Return the number of walks modulo 1000000007.
long long countEscapes(int rows, int cols, int moves, int r, int c) {
    const long long mod = 1000000007;
    const int dx[4] = {-1, 1, 0, 0}, dy[4] = {0, 0, -1, 1};
    vector<vector<long long>> ways(rows, vector<long long>(cols, 0));
    ways[r - 1][c - 1] = 1;
    long long total = 0;
    for (int step = 0; step < min(moves, rows + cols); step++) {
        vector<vector<long long>> fresh(rows, vector<long long>(cols, 0));
        for (int x = 0; x < rows; x++) {
            for (int y = 0; y < cols; y++) {
                long long here = ways[x][y];
                if (here == 0) continue;
                for (int d = 0; d < 4; d++) {
                    int a = x + dx[d], b = y + dy[d];
                    if (a >= 0 && a < rows && b >= 0 && b < cols) {
                        fresh[a][b] = (fresh[a][b] + here) % mod;
                    } else {
                        total = (total + here) % mod;  // viz: out
                    }
                }
            }
        }
        ways = fresh;
    }
    return total;
}

int main() {
    int rows, cols, moves, r, c;
    cin >> rows >> cols >> moves >> r >> c;
    cout << countEscapes(rows, cols, moves, r, c) << '\n';
    return 0;
}
