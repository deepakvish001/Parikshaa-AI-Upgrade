#include <bits/stdc++.h>
using namespace std;

// The right moves, but without sorting: before every move it scans all cards for the cheapest and the
// dearest one not used yet. About n moves of n steps each: 4 * 10^10 steps for 2 * 10^5 cards.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    long long power;
    cin >> n >> power;
    vector<long long> a(n);
    for (int i = 0; i < n; i++) cin >> a[i];
    vector<char> used(n, 0);
    int score = 0, best = 0, left = n;
    while (left > 0) {
        int lo = -1, hi = -1;
        for (int i = 0; i < n; i++) {
            if (used[i]) continue;
            if (lo < 0 || a[i] < a[lo]) lo = i;
            if (hi < 0 || a[i] >= a[hi]) hi = i;
        }
        if (power >= a[lo]) {
            power -= a[lo];
            used[lo] = 1;
            left--;
            score++;
            best = max(best, score);
        } else if (score > 0 && left > 1) {
            power += a[hi];
            used[hi] = 1;
            left--;
            score--;
        } else {
            break;
        }
    }
    cout << best << "\n";
    return 0;
}
