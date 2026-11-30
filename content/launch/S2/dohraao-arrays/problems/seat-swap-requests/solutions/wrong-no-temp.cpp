#include <bits/stdc++.h>
using namespace std;

// Wrong: swaps without a temporary variable. After a[x] = a[y], the old value of a[x] is gone,
// so a[y] = a[x] copies the same roll back and both seats hold the roll from seat j.
void swapSeats(vector<int>& a, int i, int j) {
    int x = i - 1;
    int y = j - 1;
    a[x] = a[y];
    a[y] = a[x];
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, q;
    cin >> n >> q;
    vector<int> a(n);
    for (int k = 0; k < n; k++) cin >> a[k];
    for (int r = 0; r < q; r++) {
        int i, j;
        cin >> i >> j;
        swapSeats(a, i, j);
    }
    for (int k = 0; k < n; k++) {
        if (k > 0) cout << ' ';
        cout << a[k];
    }
    cout << '\n';
    return 0;
}
