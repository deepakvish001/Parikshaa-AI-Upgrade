#include <bits/stdc++.h>
using namespace std;

// Bug: for the same end the comparator puts the EARLIER start first (l[a] < l[b]), so the
// longer window comes first instead of the shorter one.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<long long> l(n), r(n);
    for (int i = 0; i < n; i++) cin >> l[i] >> r[i];
    vector<int> order(n);
    iota(order.begin(), order.end(), 0);
    sort(order.begin(), order.end(), [&](int a, int b) {
        if (r[a] != r[b]) return r[a] < r[b];
        if (l[a] != l[b]) return l[a] < l[b];
        return a < b;
    });
    string out;
    for (int k = 0; k < n; k++) {
        if (k > 0) out += ' ';
        out += to_string(order[k] + 1);
    }
    cout << out << '\n';
    return 0;
}
