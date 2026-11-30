#include <bits/stdc++.h>
using namespace std;

// Bug: an off-by-one in the difference array. It writes d[r] -= 1 instead of d[r + 1] -= 1, so
// every booking loses its last day r in the coverage count.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int D, n;
    cin >> D >> n;
    vector<int> L(n), R(n), d(D + 2, 0);
    for (int k = 0; k < n; k++) {
        cin >> L[k] >> R[k];
        d[L[k]] += 1;
        d[R[k]] -= 1;
    }
    vector<int> one(D + 1, 0);
    int cover = 0, booked = 0;
    for (int day = 1; day <= D; day++) {
        cover += d[day];
        if (cover > 0) booked++;
        one[day] = one[day - 1] + (cover == 1 ? 1 : 0);
    }
    int least = D + 1;
    for (int k = 0; k < n; k++) least = std::min(least, one[R[k]] - one[L[k] - 1]);
    cout << booked - least << '\n';
    return 0;
}
