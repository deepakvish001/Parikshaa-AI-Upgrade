#include <bits/stdc++.h>
using namespace std;

// Tempting greedy: play the cheapest cards face up while the energy lasts, and never turn a card face
// down, because that loses a point. With energy 50 and cards 20 30 60 80 90 200 it stops at 2 points,
// but turning 200 face down pays for 60 and 80: 3 points.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    long long power;
    cin >> n >> power;
    vector<long long> a(n);
    for (int i = 0; i < n; i++) cin >> a[i];
    sort(a.begin(), a.end());
    int score = 0;
    for (int i = 0; i < n && power >= a[i]; i++) {
        power -= a[i];
        score++;
    }
    cout << score << "\n";
    return 0;
}
