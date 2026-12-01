#include <bits/stdc++.h>
using namespace std;

// Bug: starts the walk at upper_bound(l), the first key GREATER than l. The boxes that weigh
// exactly l are skipped: with boxes 20, 50, 50, count 20 50 prints 2 instead of 3.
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
            cnt[x]++;
        } else {
            int l, r;
            cin >> l >> r;
            long long total = 0;
            for (auto it = cnt.upper_bound(l), stop = cnt.upper_bound(r); it != stop; ++it)
                total += it->second;
            out += to_string(total) + '\n';
        }
    }
    cout << out;
    return 0;
}
