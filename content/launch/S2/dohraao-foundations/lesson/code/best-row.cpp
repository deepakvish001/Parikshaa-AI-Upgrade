#include <bits/stdc++.h>
using namespace std;

int main() {
    int r, c;
    cin >> r >> c;
    vector<vector<long long>> g(r, vector<long long>(c));
    for (auto& row : g)
        for (auto& x : row) cin >> x;
    int best = 0;
    long long bestSum = LLONG_MIN;
    for (int i = 0; i < r; i++) {
        long long s = 0;
        for (int j = 0; j < c; j++) s += g[i][j];
        if (s > bestSum) { bestSum = s; best = i; }   // strict >: the first row wins a tie
    }
    cout << "row " << best + 1 << " sum " << bestSum << '\n';
    return 0;
}
