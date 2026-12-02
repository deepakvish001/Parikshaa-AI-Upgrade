#include <bits/stdc++.h>
using namespace std;

// Builds the right board 1 card at a time, and after every card recomputes the gcd of every row
// and every column of the whole board from scratch, to check that the finished lines still have
// different gcds. Correct, but O((r * c)^2): about 10^10 gcd steps for a 316 x 316 board.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int t;
    cin >> t;
    string out;
    while (t--) {
        int r, c;
        cin >> r >> c;
        if (r == 1 && c == 1) {
            out += "0\n";
            continue;
        }
        vector<vector<long long>> g(r, vector<long long>(c, 0));
        for (int i = 0; i < r; i++)
            for (int j = 0; j < c; j++) {
                g[i][j] = (c == 1) ? i + 2 : 1LL * (i + 1) * (r + j + 1);
                set<long long> done;
                int finished = 0;
                for (int a = 0; a < r; a++) {
                    long long x = 0;
                    bool full = true;
                    for (int b = 0; b < c; b++) {
                        if (g[a][b] == 0) full = false;
                        x = std::gcd(x, g[a][b]);
                    }
                    if (full) { done.insert(x); finished++; }
                }
                for (int b = 0; b < c; b++) {
                    long long x = 0;
                    bool full = true;
                    for (int a = 0; a < r; a++) {
                        if (g[a][b] == 0) full = false;
                        x = std::gcd(x, g[a][b]);
                    }
                    if (full) { done.insert(x); finished++; }
                }
                if ((int)done.size() != finished) return 1;
            }
        for (int i = 0; i < r; i++)
            for (int j = 0; j < c; j++) {
                out += to_string(g[i][j]);
                out += (j + 1 < c ? ' ' : '\n');
            }
    }
    cout << out;
    return 0;
}
