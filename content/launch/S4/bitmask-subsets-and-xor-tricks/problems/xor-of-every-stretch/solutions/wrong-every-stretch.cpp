#include <bits/stdc++.h>
using namespace std;

// Correct but too slow: builds the checksum of every stretch with a running XOR from each start,
// and XORs every pair. That is about n^2 / 2 steps for each seal, 2 * 10^10 for n = 2 * 10^5.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int t;
    cin >> t;
    string out;
    while (t--) {
        int n;
        cin >> n;
        vector<long long> a(n);
        for (auto &x : a) cin >> x;
        long long s1 = 0, s2 = 0;
        for (int l = 0; l < n; l++) {
            long long cur = 0;
            for (int r = l; r < n; r++) {
                cur ^= a[r];
                s1 ^= cur;
            }
        }
        for (int i = 0; i < n; i++)
            for (int j = i + 1; j < n; j++) s2 ^= a[i] ^ a[j];
        out += to_string(s1) + " " + to_string(s2) + "\n";
    }
    cout << out;
    return 0;
}
