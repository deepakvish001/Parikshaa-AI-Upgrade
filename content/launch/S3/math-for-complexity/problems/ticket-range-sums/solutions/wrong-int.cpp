#include <bits/stdc++.h>
using namespace std;

// Bug: everything is int. l and r fit, but l + r can reach 2 * 10^9 and the product
// (l + r) * (r - l + 1) can reach about 10^18, so the result wraps around.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int q;
    cin >> q;
    string out;
    while (q--) {
        int l, r;
        cin >> l >> r;
        int total = (l + r) * (r - l + 1) / 2;
        out += to_string(total);
        out += '\n';
    }
    cout << out;
    return 0;
}
