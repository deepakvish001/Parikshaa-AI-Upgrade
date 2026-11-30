#include <bits/stdc++.h>
using namespace std;

// Bug: the amounts are read into vector<int>. Each amount fits, and the output vector is
// long long, but partial_sum adds in the value type of the INPUT, so the running total is an
// int: past 2147483647 it wraps to a negative number and the totals stop being sorted.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, q;
    cin >> n >> q;
    vector<int> a(n);
    vector<long long> pre(n);
    for (auto &v : a) cin >> v;
    partial_sum(a.begin(), a.end(), pre.begin());
    string out;
    for (int j = 0; j < q; j++) {
        long long t;
        cin >> t;
        auto it = lower_bound(pre.begin(), pre.end(), t);
        out += it == pre.end() ? string("NEVER") : to_string(it - pre.begin() + 1);
        out += '\n';
    }
    cout << out;
    return 0;
}
