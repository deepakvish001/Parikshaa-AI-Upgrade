#include <bits/stdc++.h>
using namespace std;

// Try every placement whose top-left corner keeps the stencil on the floor:
// top = 0 .. n - k and left = 0 .. m - k, both ends included.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m, k;
    cin >> n >> m >> k;
    vector<string> g(n), pat(k);
    for (auto& row : g) cin >> row;
    for (auto& row : pat) cin >> row;
    // Only the stencil cells that are not '?' can reject a placement: list them once.
    vector<int> ci, cj;
    vector<char> cv;
    for (int i = 0; i < k; i++)
        for (int j = 0; j < k; j++)
            if (pat[i][j] != '?') {
                ci.push_back(i);
                cj.push_back(j);
                cv.push_back(pat[i][j]);
            }
    int cells = ci.size();
    // fits(top, left): every listed cell equals the tile under it. It returns false at
    // the first mismatch, which is safe: 1 mismatch is enough to reject.
    auto fits = [&](int top, int left) {
        for (int t = 0; t < cells; t++)
            if (g[top + ci[t]][left + cj[t]] != cv[t]) return false;
        return true;
    };
    long long count = 0;
    for (int top = 0; top + k <= n; top++) {
        int here = 0;
        for (int left = 0; left + k <= m; left++)
            if (fits(top, left)) here++;
        count += here;                                                         // viz: top
    }
    cout << count << "\n";                                                     // viz: done
    return 0;
}
