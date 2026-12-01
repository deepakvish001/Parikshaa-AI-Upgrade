#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<long long> a(n);
    for (auto& x : a) cin >> x;
    // first[p] = the first index i where the running total pre (days 0..i) equals p.
    // The empty start, before day 0, has total 0 at index -1. Totals reach 2 * 10^14: long long.
    unordered_map<long long, int> first;
    first.reserve(2 * n + 1);
    first[0] = -1;
    long long pre = 0;
    int best = 0;
    for (int i = 0; i < n; i++) {
        pre += a[i];
        auto it = first.find(pre);
        if (it != first.end()) {
            // Days first[pre] + 1 .. i add up to pre - pre = 0.
            int length = i - it->second;  // viz: seen
            if (length > best) {
                best = length;  // viz: better
            }
        } else {
            // Only the first index is stored: a later equal total never replaces it.
            first[pre] = i;  // viz: new
        }
    }
    cout << best << "\n";
    return 0;
}
