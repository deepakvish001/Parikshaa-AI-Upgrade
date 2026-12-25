#include <bits/stdc++.h>
using namespace std;

// Return the number of pairs with sum at most cap and difference at least gap.
long long loadPairs(vector<long long> a, long long cap, long long gap) {
    sort(a.begin(), a.end());
    int n = a.size(), lo = 0, hi = n;
    long long pairs = 0;
    for (int i = 0; i < n; i++) {
        while (lo < n && a[lo] < a[i] + gap) lo++;
        while (hi > 0 && a[hi - 1] > cap - a[i]) hi--;
        int start = max(lo, i + 1);
        pairs += max(0, hi - start);  // viz: add
    }
    return pairs;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    long long cap, gap;
    cin >> n >> cap >> gap;
    vector<long long> w(n);
    for (auto& x : w) cin >> x;
    cout << loadPairs(w, cap, gap) << '\n';
    return 0;
}
