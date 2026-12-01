#include <bits/stdc++.h>
using namespace std;

// Mistake: removes the same-spot entries only once. They were added once through x and once
// through y, so each such pair is still counted 1 time instead of 0.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    unordered_map<long long, int> cx, cy, cxy;
    cx.reserve(2 * n); cy.reserve(2 * n); cxy.reserve(2 * n);
    long long pairs = 0;
    for (int j = 0; j < n; j++) {
        long long x, y;
        cin >> x >> y;
        long long spot = (x + 1000000000LL) * 2000000001LL + (y + 1000000000LL);
        int same = cxy.count(spot) ? cxy[spot] : 0;
        pairs += (long long)cx[x] + cy[y] - same;
        cx[x]++;
        cy[y]++;
        cxy[spot] = same + 1;
    }
    cout << pairs << "\n";
    return 0;
}
