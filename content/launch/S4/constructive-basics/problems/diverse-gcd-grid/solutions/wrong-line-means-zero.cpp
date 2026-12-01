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
        // BUG: thinks a board with a single row or a single column can never work,
        // but 1 x 4 works with the cards 2 3 4 5 (row gcd 1, column gcds 2..5)
        if (r == 1 || c == 1) {
            out += "0\n";
            continue;
        }
        for (int i = 1; i <= r; i++)
            for (int j = 1; j <= c; j++) {
                out += to_string(1LL * i * (r + j));
                out += (j < c ? ' ' : '\n');
            }
    }
    cout << out;
    return 0;
}
