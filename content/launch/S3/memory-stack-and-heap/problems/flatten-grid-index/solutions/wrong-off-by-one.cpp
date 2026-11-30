#include <bits/stdc++.h>
using namespace std;

// Bug: subtracts 1 from the row but not from the column, so it reads the cell to the right
// (and, in the last column, the first cell of the next row).
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int r, c;
    cin >> r >> c;
    vector<int> flat(r * c + 1, 0);
    for (int k = 0; k < r * c; k++) cin >> flat[k];
    int q;
    cin >> q;
    while (q--) {
        int i, j;
        cin >> i >> j;
        cout << flat[(i - 1) * c + j] << "\n";
    }
    return 0;
}
