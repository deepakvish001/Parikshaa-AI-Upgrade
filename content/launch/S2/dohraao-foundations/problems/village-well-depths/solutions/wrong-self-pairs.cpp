#include <bits/stdc++.h>
using namespace std;

// Wrong: counts every depth first, then for each well adds cnt[d - x] and halves the total.
// When x + x == d, the well is counted as its own partner, so d = 10 with depths 5 5 gives
// (2 + 2) / 2 = 2 pairs instead of 1.
int cnt[1000001];

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int t;
    cin >> t;
    while (t--) {
        int n;
        long long d;
        cin >> n >> d;
        vector<int> depths(n);
        for (int k = 0; k < n; k++) {
            cin >> depths[k];
            cnt[depths[k]]++;
        }
        long long total = 0;
        for (int k = 0; k < n; k++) {
            long long need = d - depths[k];
            if (need >= 0 && need <= 1000000) total += cnt[need];
        }
        cout << total / 2 << '\n';
        for (int k = 0; k < n; k++) cnt[depths[k]] = 0;
    }
    return 0;
}
