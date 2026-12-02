#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int t;
    cin >> t;
    string out;
    while (t--) {
        int r, c;
        cin >> r >> c;
        if (r == 1 && c == 1) {
            out += "0\n";   // viz: zero
            continue;
        }
        for (int i = 1; i <= r; i++) {
            for (int j = 1; j <= c; j++) {
                long long val;
                if (c == 1) {
                    // 1 column: the rows get the badges 2..r+1, the column gets gcd(2, 3, ...) = 1
                    val = i + 1;
                    out += to_string(val);   // viz: column
                } else {
                    // row i gets the badge i, column j gets the badge r + j
                    val = 1LL * i * (r + j);
                    out += to_string(val);   // viz: cell
                }
                out += (j < c ? ' ' : '\n');
            }
        }
    }
    cout << out;
    return 0;
}
