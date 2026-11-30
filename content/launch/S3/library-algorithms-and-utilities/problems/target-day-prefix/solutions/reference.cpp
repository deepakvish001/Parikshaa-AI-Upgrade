#include <bits/stdc++.h>
using namespace std;

// partial_sum adds in the value type of the INPUT, so the amounts are read as long long:
// the running total reaches 2 * 10^14. The totals never go down (amounts are >= 0), so
// lower_bound(T) is the first day whose total is at least T.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, q;
    cin >> n >> q;
    vector<long long> a(n), pre(n);
    for (auto &v : a) cin >> v;
    partial_sum(a.begin(), a.end(), pre.begin());                              // viz: add
    string out;
    for (int j = 0; j < q; j++) {
        long long t;
        cin >> t;
        auto it = lower_bound(pre.begin(), pre.end(), t);
        out += it == pre.end() ? string("NEVER") : to_string(it - pre.begin() + 1);  // viz: ask
        out += '\n';
    }
    cout << out;
    return 0;
}
