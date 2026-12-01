#include <bits/stdc++.h>
using namespace std;

// Bug: upper_bound finds the first total that is GREATER than T. When a day's total equals T
// exactly, that day already reached the target, but upper_bound skips it (and every later
// day that sold 0).
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, q;
    cin >> n >> q;
    vector<long long> a(n), pre(n);
    for (auto &v : a) cin >> v;
    partial_sum(a.begin(), a.end(), pre.begin());
    string out;
    for (int j = 0; j < q; j++) {
        long long t;
        cin >> t;
        auto it = upper_bound(pre.begin(), pre.end(), t);
        out += it == pre.end() ? string("NEVER") : to_string(it - pre.begin() + 1);
        out += '\n';
    }
    cout << out;
    return 0;
}
