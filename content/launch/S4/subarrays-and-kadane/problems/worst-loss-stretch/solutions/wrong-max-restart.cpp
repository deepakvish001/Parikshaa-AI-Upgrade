#include <bits/stdc++.h>
using namespace std;

// Mistake: copied the maximum version's step, cur = max(x, cur + x), and only changed the
// final comparison to a minimum. The running total now chases profits, so the worst stretch is
// usually missed.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<long long> v(n);
    for (auto& x : v) cin >> x;
    long long cur = v[0], worst = v[0];
    for (int i = 1; i < n; i++) {
        cur = max(v[i], cur + v[i]);
        worst = min(worst, cur);
    }
    cout << worst << "\n";
    return 0;
}
