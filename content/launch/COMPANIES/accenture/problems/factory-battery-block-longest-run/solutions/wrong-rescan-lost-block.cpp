#include <bits/stdc++.h>
using namespace std;

// Remembers only the best block, and scans the whole window again when that block leaves it.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, k;
    long long budget;
    cin >> n >> k >> budget;
    vector<long long> pre(n + 1), block;
    for (int i = 0; i < n; i++) {
        long long x;
        cin >> x;
        pre[i + 1] = pre[i] + x;
    }
    for (int s = 0; s + k <= n; s++) block.push_back(pre[s + k] - pre[s]);
    int left = 0, best = 0, first = 0, at = -1;
    for (int right = 0; right < n; right++) {
        int s = right - k + 1;
        if (s >= 0 && (at < 0 || block[s] >= block[at])) at = s;
        while (right - left + 1 > k) {
            if (at < left) {
                at = left;
                for (int j = left; j <= s; j++)
                    if (block[j] >= block[at]) at = j;
            }
            if (pre[right + 1] - pre[left] - block[at] <= budget) break;
            left++;
        }
        if (right - left + 1 > best) best = right - left + 1, first = left + 1;
    }
    cout << best << ' ' << first << '\n';
}
