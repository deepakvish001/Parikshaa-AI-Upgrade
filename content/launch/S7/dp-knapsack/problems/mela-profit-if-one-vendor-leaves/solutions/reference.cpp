#include <bits/stdc++.h>
using namespace std;

vector<int> bestWithout(int n, int W, const vector<int>& width, const vector<int>& fee) {
    vector<vector<int>> before(n + 1, vector<int>(W + 1, 0));
    for (int i = 0; i < n; i++) {
        before[i + 1] = before[i];
        for (int c = width[i]; c <= W; c++) before[i + 1][c] = max(before[i][c], before[i][c - width[i]] + fee[i]);
    }
    vector<int> after(W + 1, 0), out(n, 0);
    for (int i = n - 1; i >= 0; i--) {
        int top = 0;
        for (int c = 0; c <= W; c++) top = max(top, before[i][c] + after[W - c]);
        out[i] = top;  // viz: skip
        for (int c = W; c >= width[i]; c--) after[c] = max(after[c], after[c - width[i]] + fee[i]);
    }
    return out;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, W;
    cin >> n >> W;
    vector<int> width(n), fee(n);
    for (int i = 0; i < n; i++) cin >> width[i] >> fee[i];
    for (int x : bestWithout(n, W, width, fee)) cout << x << ' ';
    cout << '\n';
    return 0;
}
