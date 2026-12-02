#include <bits/stdc++.h>
using namespace std;

// Mistake: uses px[r] ^ px[l] for the block. px[l] already holds reading l, so XOR cancels it:
// the answer covers readings l + 1 .. r and leaves reading l out (and puts it in the rest).
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<int> px(n + 1, 0);
    for (int i = 1; i <= n; i++) {
        int x;
        cin >> x;
        px[i] = px[i - 1] ^ x;
    }
    int q;
    cin >> q;
    while (q--) {
        int l, r;
        cin >> l >> r;
        int inside = px[r] ^ px[l];
        cout << inside << " " << (px[n] ^ inside) << "\n";
    }
    return 0;
}
