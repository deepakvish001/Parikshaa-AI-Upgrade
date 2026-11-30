#include <bits/stdc++.h>
using namespace std;

// rotate(first, middle, last) makes *middle the new first element: a left rotation by
// middle - first. So rotl k is middle = begin + k % n, and rotr k is middle = begin + (n - k % n) % n.
// k can be up to 10^9, so it is reduced mod n first: middle must stay inside the range.
// reverse(begin + l - 1, begin + r) reverses positions l..r (the end iterator is 1 past r).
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
            reverse(shelf.begin() + (l - 1), shelf.begin() + r);                  // viz: rev
        } else {
            long long k;
            cin >> k;
            int s = (int)(k % n);
            if (op == "rotl") {
                rotate(shelf.begin(), shelf.begin() + s, shelf.end());            // viz: rotl
            } else {
                rotate(shelf.begin(), shelf.begin() + (n - s) % n, shelf.end());  // viz: rotr
            }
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
