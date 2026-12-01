#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<long long> p(n);
    for (auto &x : p) cin >> x;
    unordered_set<long long> seen;   // the points inside the window p[l..r]; all different
    seen.reserve(2 * n);
    int l = 0;
    long long s = 0;      // s = p[l] + ... + p[r], up to about 2 * 10^14
    long long best = 0;
    for (int r = 0; r < n; r++) {
        long long x = p[r];
        while (seen.count(x)) {   // x would repeat: drop rounds from the left until the old x is gone
            seen.erase(p[l]);
            s -= p[l];
            l++;   // viz: drop
        }
        seen.insert(x);
        s += x;
        best = max(best, s);   // viz: add
    }
    cout << best << '\n';
    return 0;
}
