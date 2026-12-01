#include <bits/stdc++.h>
using namespace std;

// Wrong: keeps the best h[i] - x[i] over ALL earlier hoardings, forgetting that the partner
// must be within k. It pairs hoardings that are too far apart.
int main() {
    int n;
    long long k;
    cin >> n >> k;
    vector<long long> x(n), h(n);
    for (auto& v : x) cin >> v;
    for (auto& v : h) cin >> v;
    bool found = false;
    long long best = 0, bestLeft = LLONG_MIN;
    for (int j = 0; j < n; j++) {
        if (j > 0 && x[j] - x[j - 1] <= k) {
            long long s = bestLeft + h[j] + x[j];
            if (!found || s > best) { found = true; best = s; }
        }
        bestLeft = max(bestLeft, h[j] - x[j]);
    }
    if (found) cout << best << '\n';
    else cout << "NO PAIR\n";
    return 0;
}
