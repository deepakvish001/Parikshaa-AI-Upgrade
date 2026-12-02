#include <bits/stdc++.h>
using namespace std;

// Mistake: starts a new set when the price does not rise (p[r] <= p[r - 1]) instead of when it
// drops (p[r] < p[r - 1]). 2 boxes of the same price may stand together, so 2 3 3 is cut into
// 2 3 and 3, and it prints 2 instead of 3.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    long long b;
    cin >> n >> b;
    vector<long long> p(n);
    for (auto& x : p) cin >> x;
    int l = 0, best = 0;
    long long total = 0;
    for (int r = 0; r < n; r++) {
        if (r > 0 && p[r] <= p[r - 1]) {
            l = r;
            total = 0;
        }
        total += p[r];
        while (total > b) {
            total -= p[l];
            l++;
        }
        best = max(best, r - l + 1);
    }
    cout << best << "\n";
    return 0;
}
