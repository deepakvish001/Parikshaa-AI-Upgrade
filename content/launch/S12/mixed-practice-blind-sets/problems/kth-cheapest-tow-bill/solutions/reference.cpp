#include <bits/stdc++.h>
using namespace std;

// Return the k-th smallest (length * sum) over all runs of w.
long long kthBill(const vector<int>& w, long long k) {
    int n = w.size();
    vector<long long> prefix(n + 1, 0);
    for (int i = 0; i < n; i++) prefix[i + 1] = prefix[i] + w[i];
    long long lo = 1, hi = n * prefix[n];
    while (lo < hi) {
        long long mid = (lo + hi) / 2;  // viz: try
        long long found = 0;
        for (int right = 1, left = 0; right <= n; right++) {
            while (left < right && (long long)(right - left) * (prefix[right] - prefix[left]) > mid) left++;
            found += right - left;
        }
        if (found >= k) {
            hi = mid;  // viz: yes
        } else {
            lo = mid + 1;  // viz: no
        }
    }
    return lo;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    long long k;
    cin >> n >> k;
    vector<int> w(n);
    for (int& v : w) cin >> v;
    cout << kthBill(w, k) << '\n';
    return 0;
}
