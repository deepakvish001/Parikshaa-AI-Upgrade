#include <bits/stdc++.h>
using namespace std;

// Every break adds exactly 1 piece. A box with k pieces and S squares always needs
// S - k breaks, in any order, so the minimum and the maximum are equal.
// r and c are long long, so r * c (up to 10^18) is made in 64 bits.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int q;
    cin >> q;
    string out;
    for (int box = 1; box <= q; box++) {
        int k;
        cin >> k;
        long long need = 0;
        for (int j = 0; j < k; j++) {
            long long r, c;
            cin >> r >> c;
            need += r * c - 1;                                                 // viz: piece
        }
        out += to_string(need) + " " + to_string(need) + "\n";                 // viz: box
    }
    cout << out;
    return 0;
}
