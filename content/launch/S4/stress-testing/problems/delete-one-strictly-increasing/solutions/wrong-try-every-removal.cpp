#include <bits/stdc++.h>
using namespace std;

// Correct but too slow: removes each position in turn and scans the whole line again.
// When the only problem is near the end, every scan walks almost all n readings:
// about 10^10 steps for 10^5 readings.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<long long> a(n);
    for (auto &x : a) cin >> x;
    for (int j = 0; j < n; j++) {
        bool fine = true;
        long long last = -1;
        for (int k = 0; k < n; k++) {
            if (k == j) continue;
            if (a[k] <= last) {
                fine = false;
                break;
            }
            last = a[k];
        }
        if (fine) {
            cout << "YES " << j + 1 << '\n';
            return 0;
        }
    }
    cout << "NO\n";
    return 0;
}
