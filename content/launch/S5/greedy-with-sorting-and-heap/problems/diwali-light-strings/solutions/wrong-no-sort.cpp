#include <bits/stdc++.h>
using namespace std;

// Wrong: runs the right binary search and the right greedy check, but on the houses in INPUT
// order. The greedy only works on sorted positions; unsorted, it starts far too many strings.
int stringsNeeded(const vector<long long>& xs, long long length) {
    int count = 1;
    long long start = xs[0];
    for (long long v : xs) {
        if (v > start + length) {
            count++;
            start = v;
        }
    }
    return count;
}

long long shortestString(const vector<long long>& pos, int k) {
    long long lo = 0, hi = *max_element(pos.begin(), pos.end()) - *min_element(pos.begin(), pos.end());
    while (lo < hi) {
        long long mid = (lo + hi) / 2;
        if (stringsNeeded(pos, mid) <= k) hi = mid;
        else lo = mid + 1;
    }
    return lo;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int t;
    cin >> t;
    while (t--) {
        int n, k;
        cin >> n >> k;
        vector<long long> pos(n);
        for (auto& x : pos) cin >> x;
        cout << shortestString(pos, k) << '\n';
    }
    return 0;
}
