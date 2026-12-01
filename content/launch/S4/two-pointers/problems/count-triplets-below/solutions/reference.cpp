#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    long long x;
    cin >> n >> x;
    vector<long long> t(n);
    for (auto &v : t) cin >> v;
    sort(t.begin(), t.end());   // the times, smallest first
    long long count = 0;         // up to about 10^10: needs 64 bits
    for (int i = 0; i + 2 < n; i++) {
        long long need = x - t[i];   // the other 2 questions must take less than this
        int l = i + 1, r = n - 1;
        while (l < r) {
            if (t[l] + t[r] < need) {
                count += r - l;   // viz: take
                l++;
            } else {
                r--;   // viz: drop
            }
        }
    }
    cout << count << "\n";
    return 0;
}
