#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int t;
    cin >> t;
    while (t--) {
        long long n, k;
        cin >> n >> k;
        // cnt[j] = packets of 2^j grams. Start from the binary form of n: the fewest packets.
        long long cnt[31];
        for (int j = 0; j < 31; j++) cnt[j] = (n >> j) & 1;
        long long have = __builtin_popcountll(n);  // viz: start
        // Fewest packets = the set bits of n; most packets = n packets of 1 gram.
        if (k < have || k > n) {
            cout << "NO\n";  // viz: no
            continue;
        }
        long long need = k - have;
        // Splitting 1 packet of 2^j into 2 of 2^(j-1) adds 1 packet. Split from the top down,
        // many at once, so the halves can be split again further down.
        for (int j = 30; j >= 1 && need > 0; j--) {
            long long x = min(cnt[j], need);
            if (x > 0) {
                cnt[j] -= x;
                cnt[j - 1] += 2 * x;
                need -= x;  // viz: split
            }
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
