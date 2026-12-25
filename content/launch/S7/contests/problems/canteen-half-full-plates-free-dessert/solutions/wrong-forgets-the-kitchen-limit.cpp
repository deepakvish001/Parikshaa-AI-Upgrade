#include <bits/stdc++.h>
using namespace std;

int smallestBill(const vector<int>& h, const vector<int>& f, int k, int t) {
    int total = 0;
    for (int x : f) total += x;
    vector<int> fewest(total + 1, 1000);
    fewest[0] = 0;
    for (size_t i = 0; i < h.size(); i++) {
        for (int s = total; s >= 0; s--) {
            int best = 1000;
            if (s >= h[i]) best = fewest[s - h[i]];
            if (s >= f[i]) best = min(best, fewest[s - f[i]] + 1);
            fewest[s] = best;
        }  // viz: add
    }
    for (int s = t; s <= total; s++)
        if (fewest[s] <= 100) return s;
    return -1;
}

int main() {
    int n, k, t;
    cin >> n >> k >> t;
    vector<int> h(n), f(n);
    for (int i = 0; i < n; i++) cin >> h[i] >> f[i];
    cout << smallestBill(h, f, k, t) << '\n';
    return 0;
}
