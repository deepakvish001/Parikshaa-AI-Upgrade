#include <bits/stdc++.h>
using namespace std;

// Correct but too slow: the brute force in C++. For every misplaced jar it scans the rest of the
// shelf for a partner to trade with, then (second pass) for any jar of the type its place needs.
// When the shelf is all 3-way loops (2s in zone 1, 3s in zone 2, 1s in zone 3), no partner exists
// and every scan walks to the end: about n^2 / 2 = 8 * 10^10 steps for n = 4 * 10^5.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<int> a(n);
    for (int i = 0; i < n; i++) cin >> a[i];
    vector<int> want(a);
    sort(want.begin(), want.end());
    long long swaps = 0;
    for (int i = 0; i < n; i++) {
        if (a[i] == want[i]) continue;
        for (int j = i + 1; j < n; j++) {
            if (a[j] == want[i] && want[j] == a[i]) {
                int t = a[i]; a[i] = a[j]; a[j] = t;
                swaps++;
                break;
            }
        }
    }
    for (int i = 0; i < n; i++) {
        if (a[i] == want[i]) continue;
        for (int j = i + 1; j < n; j++) {
            if (a[j] == want[i] && a[j] != want[j]) {
                int t = a[i]; a[i] = a[j]; a[j] = t;
                swaps++;
                break;
            }
        }
    }
    cout << swaps << "\n";
    return 0;
}
