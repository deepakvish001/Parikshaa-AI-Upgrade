#include <bits/stdc++.h>
using namespace std;

// Correct answers, but too slow: from every start day it walks right until the target is reached.
// When nothing (or only the whole list) reaches it, every walk goes to the end: about
// n^2 / 2 = 2 * 10^10 steps for n = 2 * 10^5.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    long long S;
    cin >> n >> S;
    vector<long long> a(n);
    for (auto& x : a) cin >> x;
    int best = 0;
    for (int l = 0; l < n; l++) {
        long long total = 0;
        for (int r = l; r < n; r++) {
            total += a[r];
            if (total >= S) {
                if (best == 0 || r - l + 1 < best) best = r - l + 1;
                break;
            }
        }
    }
    cout << best << "\n";
    return 0;
}
