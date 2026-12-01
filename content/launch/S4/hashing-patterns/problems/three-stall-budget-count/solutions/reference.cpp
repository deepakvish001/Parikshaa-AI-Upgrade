#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    long long T;   // up to 3 * 10^9: does not fit in int
    cin >> n >> T;
    vector<long long> a(n);
    for (auto& x : a) cin >> x;
    unordered_map<long long, int> before;   // price -> stalls left of the middle stall j
    before.reserve(2 * n);
    long long ways = 0;   // up to about 1.07 * 10^10: needs 64 bits
    for (int j = 0; j < n; j++) {
        // Stall j is the middle stall. For every right stall k > j, the left stall must cost
        // T - a[j] - a[k]; before[...] says how many left stalls i < j have that price.
        long long found = 0;
        for (int k = j + 1; k < n; k++) {
            auto it = before.find(T - a[j] - a[k]);
            if (it != before.end()) found += it->second;
        }
        ways += found;   // viz: middle
        before[a[j]]++;   // viz: add
    }
    cout << ways << '\n';
    return 0;
}
