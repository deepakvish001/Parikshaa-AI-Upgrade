#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m, q;
    cin >> n >> m >> q;
    vector<int> H((size_t)n * m);   // H[r * m + c]: height of row r, column c (0-based)
    for (auto& x : H) cin >> x;
    for (int t = 0; t < q; t++) {
        int c1, c2;
        cin >> c1 >> c2;
        // TODO: follow the ranger's rule on columns c1..c2 and print the cell it stops on
        cout << 0 << ' ' << 0 << '\n';
    }
    return 0;
}
