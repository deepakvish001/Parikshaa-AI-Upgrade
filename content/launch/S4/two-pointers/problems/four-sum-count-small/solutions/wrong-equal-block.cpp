#include <bits/stdc++.h>
using namespace std;

// Bug: sorts, fixes 2 packets and counts the other 2 with 2 pointers, multiplying the run of
// equal weights at l by the run at r. When w[l] == w[r] both runs are the SAME block of m
// packets, so it adds m * m instead of m * (m - 1) / 2.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    long long t;
    cin >> n >> t;
    vector<long long> w(n);
    for (auto &v : w) cin >> v;
    sort(w.begin(), w.end());
    long long total = 0;
    for (int i = 0; i < n; i++)
        for (int j = i + 1; j < n; j++) {
            long long need = t - w[i] - w[j];
            int l = j + 1, r = n - 1;
            while (l < r) {
                long long s = w[l] + w[r];
                if (s < need) l++;
                else if (s > need) r--;
                else {
                    long long cl = 1, cr = 1;
                    while (l + cl <= r && w[l + cl] == w[l]) cl++;
                    while (r - cr >= l && w[r - cr] == w[r]) cr++;
                    total += cl * cr;
                    l += (int)cl;
                    r -= (int)cr;
                }
            }
        }
    cout << total << "\n";
    return 0;
}
