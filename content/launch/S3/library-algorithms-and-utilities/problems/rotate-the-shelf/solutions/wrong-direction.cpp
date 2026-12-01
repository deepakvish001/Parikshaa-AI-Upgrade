#include <bits/stdc++.h>
using namespace std;

// Bug: the 2 directions are swapped. rotate(first, middle, last) moves *middle to the front,
// which is a LEFT rotation by middle - first; this code uses begin + k for rotr and
// begin + n - k for rotl, so every rotation goes the wrong way.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, q;
    cin >> n >> q;
    vector<int> shelf(n);
    for (int &b : shelf) cin >> b;
    for (int j = 0; j < q; j++) {
        string op;
        cin >> op;
        if (op == "rev") {
            int l, r;
            cin >> l >> r;
            reverse(shelf.begin() + (l - 1), shelf.begin() + r);
        } else {
            long long k;
            cin >> k;
            int s = (int)(k % n);
            if (op == "rotr") rotate(shelf.begin(), shelf.begin() + s, shelf.end());
            else rotate(shelf.begin(), shelf.begin() + (n - s) % n, shelf.end());
        }
    }
    string out;
    for (int i = 0; i < n; i++) {
        if (i) out += ' ';
        out += to_string(shelf[i]);
    }
    out += '\n';
    cout << out;
    return 0;
}
