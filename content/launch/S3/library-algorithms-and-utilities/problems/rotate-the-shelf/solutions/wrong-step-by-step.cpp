#include <bits/stdc++.h>
using namespace std;

// Bug (speed): rotates 1 book at a time, k times, without reducing k mod n. Each step is
// O(n), and k can be 10^9, so even 1 operation is about 2 * 10^12 moves.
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
            for (long long step = 0; step < k; step++) {
                if (op == "rotl") rotate(shelf.begin(), shelf.begin() + 1, shelf.end());
                else rotate(shelf.begin(), shelf.end() - 1, shelf.end());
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
