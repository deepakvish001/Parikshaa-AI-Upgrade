#include <bits/stdc++.h>
using namespace std;

int richestStack(int W, const vector<int>& d, const vector<int>& w, const vector<int>& p) {
    int n = d.size(), best = 0;
    vector<vector<int>> tops(n, vector<int>(W + 1, 0));
    for (int i = 0; i < n; i++) {
        if (w[i] > W) continue;
        tops[i][w[i]] = p[i];
        for (int j = 0; j < i; j++) {
            if (d[j] <= d[i]) continue;
            for (int c = w[i] + 1; c <= W; c++)
                if (tops[j][c - w[i]]) tops[i][c] = max(tops[i][c], tops[j][c - w[i]] + p[i]);
        }
        best = max(best, *max_element(tops[i].begin(), tops[i].end()));  // viz: pot
    }
    return best;
}

int main() {
    int n, W;
    cin >> n >> W;
    vector<int> d(n), w(n), p(n);
    for (int i = 0; i < n; i++) cin >> d[i] >> w[i] >> p[i];
    cout << richestStack(W, d, w, p) << '\n';
    return 0;
}
