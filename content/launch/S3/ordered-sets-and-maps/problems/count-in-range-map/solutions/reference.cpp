#include <bits/stdc++.h>
using namespace std;

// map<int, int> weight -> number of boxes. The keys stay sorted, so the weights in [l, r] are
// the keys from lower_bound(l) up to (not including) upper_bound(r). At most 1000 different
// weights exist, so 1 walk visits at most 1000 keys, however many boxes share a weight.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int q;
    cin >> q;
    map<int, int> cnt;
    string out, op;
    for (int k = 0; k < q; k++) {
        cin >> op;
        if (op == "add") {
            int x;
            cin >> x;
            cnt[x]++;                                                          // viz: add
        } else {
            int l, r;
            cin >> l >> r;
            long long total = 0;
            for (auto it = cnt.lower_bound(l), stop = cnt.upper_bound(r); it != stop; ++it)
                total += it->second;
            out += to_string(total) + '\n';                                    // viz: count
        }
    }
    cout << out;
    return 0;
}
