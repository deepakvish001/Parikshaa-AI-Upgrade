#include <bits/stdc++.h>
using namespace std;

// Right answers, too slow: for every near line, copies the whole set into a vector, sorts it by
// (distance to x, value) and prints the first k. With 2 * 10^4 values and 2 * 10^4 near lines
// that is 2 * 10^4 sorts of 2 * 10^4 values, about 6 * 10^9 comparisons.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int q;
    cin >> q;
    set<long long> vals;
    string out, op;
    vector<long long> all;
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
                out += "NONE\n";
                continue;
            }
            all.assign(vals.begin(), vals.end());
            sort(all.begin(), all.end(), [&](long long a, long long b) {
                long long da = llabs(a - x), db = llabs(b - x);
                return da != db ? da < db : a < b;
            });
            int take = min<long long>(k, all.size());
            for (int i = 0; i < take; i++) {
                if (i > 0) out += ' ';
                out += to_string(all[i]);
            }
            out += '\n';
        }
    }
    cout << out;
    return 0;
}
