#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    long long k;
    cin >> n >> k;
    vector<long long> a(n);
    for (auto& x : a) cin >> x;
    // first[p] = the first index i where the running total of days 0..i equals p.
    // The empty start, before day 0, has total 0 at index -1. Totals reach 2 * 10^14: long long.
    unordered_map<long long, int> first;
    first.reserve(2 * n + 1);
    first[0] = -1;
    long long pre = 0;
    int best = 0;
    for (int i = 0; i < n; i++) {
        pre += a[i];
        // days j + 1 .. i add up to pre - first-total, so we need an earlier total pre - k
        long long need = pre - k;  // viz: look
        auto it = first.find(need);
        if (it != first.end()) {
            int length = i - it->second;
            if (length > best) {
                best = length;  // viz: better
            }
        }
        // emplace does nothing when pre is already there: only the first index is kept
        first.emplace(pre, i);
    }
    cout << best << "\n";
    return 0;
}
