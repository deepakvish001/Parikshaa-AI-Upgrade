#include <bits/stdc++.h>
using namespace std;

// One flat vector of r * c values, row after row. Cell (i, j), 1-based, is at (i - 1) * c + (j - 1).
// r * c <= 2 * 10^5, so the vector holds at most 2 * 10^5 ints = 800 KB, on the heap.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int r, c;
    cin >> r >> c;
    vector<int> flat(r * c);
    for (int k = 0; k < r * c; k++) cin >> flat[k];
    int q;
    cin >> q;
    string out;
    for (int k = 0; k < q; k++) {
        int i, j;
        cin >> i >> j;
        int idx = (i - 1) * c + (j - 1);              // viz: idx
        out += to_string(flat[idx]) + "\n";           // viz: answer
    }
    cout << out;
    return 0;
}
