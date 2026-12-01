#include <bits/stdc++.h>
using namespace std;

// Sort, take prefix sums of the cheapest items (long long: up to 10^14), and for each
// budget find the largest k with pre[k] <= b by upper_bound.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, q;
    cin >> n >> q;
    vector<long long> p(n);
    for (auto &x : p) cin >> x;
    sort(p.begin(), p.end());
    vector<long long> pre(n + 1, 0);
    for (int k = 1; k <= n; k++) {
        pre[k] = pre[k - 1] + p[k - 1];                                        // viz: build
    }
    string out;
    for (int j = 0; j < q; j++) {
        long long b;
        cin >> b;
        // upper_bound: the first pre[k] > b. Everything before it is <= b, pre[0] = 0 included.
        int k = int(upper_bound(pre.begin(), pre.end(), b) - pre.begin()) - 1;
        out += to_string(k) + "\n";                                            // viz: answer
    }
    cout << out;
    return 0;
}
