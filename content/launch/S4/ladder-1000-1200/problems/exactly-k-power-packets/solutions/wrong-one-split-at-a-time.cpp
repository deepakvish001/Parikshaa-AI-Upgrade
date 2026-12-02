#include <bits/stdc++.h>
using namespace std;

// Correct answers, but too slow: splits 1 packet per step, each time finding the largest size
// again. With k up to 10^9 that is up to about 10^9 steps of 31 checks for 1 order.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int t;
    cin >> t;
    while (t--) {
        long long n, k;
        cin >> n >> k;
        long long cnt[31];
        for (int j = 0; j < 31; j++) cnt[j] = (n >> j) & 1;
        long long have = __builtin_popcountll(n);
        if (k < have || k > n) {
            cout << "NO\n";
            continue;
        }
        while (have < k) {
            int j = 30;
            while (cnt[j] == 0) j--;
            cnt[j]--;
            cnt[j - 1] += 2;
            have++;
        }
        int m = 0;
        for (int j = 0; j < 31; j++)
            if (cnt[j] > 0) m++;
        cout << "YES\n" << m << "\n";
        for (int j = 0; j < 31; j++)
            if (cnt[j] > 0) cout << (1LL << j) << " " << cnt[j] << "\n";
    }
    return 0;
}
