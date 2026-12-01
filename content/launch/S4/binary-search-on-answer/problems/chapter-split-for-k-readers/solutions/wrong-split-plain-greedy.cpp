#include <bits/stdc++.h>
using namespace std;

// Mistake: finds the right page limit, but builds the split with the plain greedy of the check:
// each reader takes chapters while they fit, with no thought for the readers still to come.
// When fewer than k blocks are enough, the last readers get nothing and fewer than k starts print.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, k;
    cin >> n >> k;
    vector<long long> p(n);
    long long lo = 0, hi = 0;
    for (auto& v : p) {
        cin >> v;
        lo = max(lo, v);
        hi += v;
    }
    long long ans = hi;
    while (lo <= hi) {
        long long mid = lo + (hi - lo) / 2;
        int blocks = 1;
        long long cur = 0;
        for (long long v : p) {
            if (cur + v > mid) {
                blocks++;
                cur = v;
            } else {
                cur += v;
            }
        }
        if (blocks <= k) {
            ans = mid;
            hi = mid - 1;
        } else {
            lo = mid + 1;
        }
    }
    string out = to_string(ans) + "\n";
    int pos = 0, readers = 0;
    while (pos < n && readers < k) {
        int start = pos;
        long long cur = 0;
        while (pos < n && cur + p[pos] <= ans) {
            cur += p[pos];
            pos++;
        }
        if (readers) out += ' ';
        out += to_string(start + 1);
        readers++;
    }
    out += '\n';
    cout << out;
    return 0;
}
