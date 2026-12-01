#include <bits/stdc++.h>
using namespace std;

// Seats are numbered from 1 in the story; boxes are numbered from 0. The vector is passed by
// reference, so the swap changes the caller's row.
void swapSeats(vector<int>& a, int i, int j) {
    int x = i - 1;
    int y = j - 1;
    int tmp = a[x];  // viz: hold
    a[x] = a[y];
    a[y] = tmp;  // viz: done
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
    string out;
    for (int k = 0; k < n; k++) {
        if (k > 0) out += ' ';
        out += to_string(a[k]);
    }
    out += '\n';
    cout << out;
    return 0;
}
