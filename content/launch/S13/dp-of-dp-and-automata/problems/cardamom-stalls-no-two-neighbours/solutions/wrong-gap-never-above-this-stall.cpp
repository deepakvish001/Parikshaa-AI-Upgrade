#include <bits/stdc++.h>
using namespace std;

const long long MOD = 1000000007LL;

// lo[i] and hi[i] are the smallest and the largest quality at stall i (from 0).
int totalBest(int n, const vector<int>& lo, const vector<int>& hi) {
    int top = *max_element(hi.begin(), hi.end());
    vector<long long> cnt(top + 1, 0), diff(top + 2);
    cnt[0] = 1;
    long long total = 0;
    for (int i = 0; i < n; i++) {
        int low = lo[i], high = hi[i];
        fill(diff.begin(), diff.end(), 0);
        long long zero = 0;
        for (int d = 0; d <= high; d++) {
            long long c = cnt[d];
            if (c == 0) continue;
            if (high <= d) {
                zero += c * (high - low + 1);
                continue;
            }
            if (low <= d) {
                zero += c * (d - low + 1);
                diff[1] += c;
            } else {
                diff[low - d] += c;
            }
            diff[high - d + 1] -= c;
        }
        cnt[0] = zero % MOD;
        long long run = 0, gain = 0;
        for (int d = 1; d <= top; d++) {
            run += diff[d];
            cnt[d] = run % MOD;
            gain += d * cnt[d];
        }
        total = (total * (high - low + 1) + gain) % MOD;  // viz: stall
    }
    return (int)total;
}

int main() {
    int n;
    cin >> n;
    vector<int> lo(n), hi(n);
    for (int i = 0; i < n; i++) cin >> lo[i] >> hi[i];
    cout << totalBest(n, lo, hi) << '\n';
    return 0;
}
