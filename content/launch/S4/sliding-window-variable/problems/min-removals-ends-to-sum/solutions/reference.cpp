#include <bits/stdc++.h>
using namespace std;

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
    // Unloading x tonnes from the 2 ends leaves a middle block that holds total - x tonnes.
    // Fewest moves = n - (the longest middle block with exactly that sum).
    long long target = total - x;
    if (target < 0) {
        cout << -1 << '\n';
        return 0;
    }
    int keep = -1;          // length of the longest block with sum == target; -1 = none yet
    long long cur = 0;      // sum of w[left..right]
    int left = 0;
    for (int right = 0; right < n; right++) {
        cur += w[right];   // viz: add
        while (cur > target) {
            cur -= w[left];
            left++;   // viz: drop
        }
        if (cur == target) {
            keep = max(keep, right - left + 1);   // viz: match
        }
    }
    cout << (keep >= 0 ? n - keep : -1) << '\n';
    return 0;
}
