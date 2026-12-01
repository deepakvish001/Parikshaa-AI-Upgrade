#include <bits/stdc++.h>
using namespace std;

// Bug: reverse(begin + l - 1, begin + r - 1) stops 1 book early. The end iterator of a range
// is 1 PAST the last element, so position r is left out of every reversal.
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
            reverse(shelf.begin() + (l - 1), shelf.begin() + (r - 1));
        } else {
            long long k;
            cin >> k;
            int s = (int)(k % n);
            if (op == "rotl") rotate(shelf.begin(), shelf.begin() + s, shelf.end());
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
