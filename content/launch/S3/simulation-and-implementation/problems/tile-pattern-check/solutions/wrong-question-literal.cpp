#include <bits/stdc++.h>
using namespace std;

// Bug: forgets the wildcard and compares '?' with the tile like any other character.
// The floor has only letters, so a stencil with a '?' never fits: sample 1 prints 0.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m, k;
    cin >> n >> m >> k;
    vector<string> g(n), pat(k);
    for (auto& row : g) cin >> row;
    for (auto& row : pat) cin >> row;
    long long count = 0;
    for (int top = 0; top + k <= n; top++)
        for (int left = 0; left + k <= m; left++) {
            bool ok = true;
            for (int i = 0; i < k && ok; i++)
                for (int j = 0; j < k; j++)
                    if (pat[i][j] != g[top + i][left + j]) {
                        ok = false;
                        break;
                    }
            if (ok) count++;
        }
    cout << count << "\n";
    return 0;
}
