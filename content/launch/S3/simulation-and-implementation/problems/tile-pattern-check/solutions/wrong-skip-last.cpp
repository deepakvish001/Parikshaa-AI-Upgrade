#include <bits/stdc++.h>
using namespace std;

// Bug: loops top < n - k and left < m - k, so the last row and the last column of
// placements are never tried. When k = n (sample 2) no row of placements is left at
// all, and it prints 0.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m, k;
    cin >> n >> m >> k;
    vector<string> g(n), pat(k);
    for (auto& row : g) cin >> row;
    for (auto& row : pat) cin >> row;
    auto fits = [&](int top, int left) {
        for (int i = 0; i < k; i++)
            for (int j = 0; j < k; j++) {
                char p = pat[i][j];
                if (p != '?' && p != g[top + i][left + j]) return false;
            }
        return true;
    };
    long long count = 0;
    for (int top = 0; top < n - k; top++)
        for (int left = 0; left < m - k; left++)
            if (fits(top, left)) count++;
    cout << count << "\n";
    return 0;
}
