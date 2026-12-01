#include <bits/stdc++.h>
using namespace std;

// Bug: every value fits in an int, so the set and both distances are int too. With -2 * 10^9 in
// the set and x = 10^9, x - (-2 * 10^9) = 3 * 10^9 passes 2^31 - 1, wraps around to a negative
// number and looks nearer than everything else.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int q;
    cin >> q;
    set<int> vals;
    string out, op;
    for (int t = 0; t < q; t++) {
        int x;
        cin >> op >> x;
        if (op == "insert") {
            vals.insert(x);
        } else if (op == "erase") {
            vals.erase(x);
        } else {
            int k;
            cin >> k;
            if (vals.empty()) {
                out += "NONE\n";
                continue;
            }
            auto r = vals.lower_bound(x);
            auto l = r;
            string line;
            for (int got = 0; got < k && (l != vals.begin() || r != vals.end()); got++) {
                int w;
                if (r == vals.end()) {
                    --l;
                    w = *l;
                } else if (l == vals.begin()) {
                    w = *r;
                    ++r;
                } else {
                    int dl = x - *prev(l), dr = *r - x;
                    if (dl <= dr) {
                        --l;
                        w = *l;
                    } else {
                        w = *r;
                        ++r;
                    }
                }
                if (got > 0) line += ' ';
                line += to_string(w);
            }
            out += line + '\n';
        }
    }
    cout << out;
    return 0;
}
