#include <bits/stdc++.h>
using namespace std;

long long bestUse(int W, int T, const vector<int>& w, const vector<int>& v) {
    vector<long long> freeRow(W + 1, 0), tied(W + 1, 0);
    long long best = 0;
    for (size_t i = 0; i < w.size(); i++) {
        int x = w[i];
        for (int c = W; c >= x; c--) freeRow[c] = max(freeRow[c], freeRow[c - x] + v[i]);
        for (int c = W; c >= x; c--) tied[c] = max(tied[c], tied[c - x] + v[i]);
        if (x <= T)
            for (int c = 0; c <= W; c++) tied[c] = max(tied[c], freeRow[c] + v[i]);
        best = max(freeRow[W], tied[W]);  // viz: thing
    }
    return best;
}

int main() {
    int n, W, T;
    cin >> n >> W >> T;
    vector<int> w(n), v(n);
    for (int i = 0; i < n; i++) cin >> w[i] >> v[i];
    cout << bestUse(W, T, w, v) << '\n';
    return 0;
}
