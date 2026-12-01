#include <bits/stdc++.h>
using namespace std;

// Bug: only counts a middle block that still has at least 1 wagon (left <= right). When x is the
// whole train (total == x) the block to keep is empty, so it prints -1 instead of n.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    long long x;
    cin >> n >> x;
    vector<long long> w(n);
    long long total = 0;
    for (int i = 0; i < n; i++) {
        cin >> w[i];
        total += w[i];
    }
    long long target = total - x;
    if (target < 0) {
        cout << -1 << '\n';
        return 0;
    }
    int keep = -1, left = 0;
    long long cur = 0;
    for (int right = 0; right < n; right++) {
        cur += w[right];
        while (cur > target && left <= right) {
            cur -= w[left];
            left++;
        }
        if (cur == target && left <= right) keep = max(keep, right - left + 1);
    }
    cout << (keep >= 0 ? n - keep : -1) << '\n';
    return 0;
}
