#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    long long power;
    cin >> n >> power;
    vector<long long> a(n);
    for (int i = 0; i < n; i++) cin >> a[i];
    sort(a.begin(), a.end());
    int lo = 0, hi = n - 1;   // the cheapest and the dearest card not used yet
    int score = 0, best = 0;
    while (lo <= hi) {
        if (power >= a[lo]) {
            // play the cheapest card face up: pay its value, gain 1 point
            power -= a[lo];
            lo++;
            score++;
            best = max(best, score);   // viz: buy
        } else if (score > 0 && lo < hi) {
            // stuck: give up 1 point for the dearest card's value
            power += a[hi];
            hi--;
            score--;   // viz: sell
        } else {
            break;
        }
    }
    cout << best << "\n";
    return 0;
}
