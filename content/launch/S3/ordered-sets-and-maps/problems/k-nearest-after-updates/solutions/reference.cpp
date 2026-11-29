#include <bits/stdc++.h>
using namespace std;

// set<long long> keeps the values sorted. For near x k, r = lower_bound(x) is the smallest value
// >= x and l walks left from it: the k nearest values are always the next one on the left or the
// next one on the right. Before reading *prev(l), check l != begin(); before *r, check r != end().
// A distance can be 4 * 10^9, more than an int holds, so the values are long long.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int q;
    cin >> q;
    set<long long> vals;
    string out, op;
    for (int t = 0; t < q; t++) {
        long long x;
        cin >> op >> x;
        if (op == "insert") {
            vals.insert(x);
        } else if (op == "erase") {
            vals.erase(x);
        } else {
            int k;
            cin >> k;
            if (vals.empty()) {
                out += "NONE\n";   // viz: none
                continue;
            }
            auto r = vals.lower_bound(x);
            auto l = r;
            string line;
            for (int got = 0; got < k && (l != vals.begin() || r != vals.end()); got++) {
                long long w;
                if (r == vals.end() || (l != vals.begin() && x - *prev(l) <= *r - x)) {
                    --l;
                    w = *l;
                } else {
                    w = *r;
                    ++r;
                }
                if (got > 0) line += ' ';
                line += to_string(w);   // viz: pick
            }
            out += line + '\n';   // viz: line
        }
    }
    cout << out;
    return 0;
}
