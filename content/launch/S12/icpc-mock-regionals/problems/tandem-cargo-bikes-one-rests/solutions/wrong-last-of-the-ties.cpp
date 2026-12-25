#include <bits/stdc++.h>
using namespace std;

// Return {smallest gap, smallest stamina of a rider who can rest}.
pair<int, int> restRider(int n, const vector<int>& a) {
    vector<int> b = a;
    sort(b.begin(), b.end());
    int m = n / 2, top = 1000000000;
    vector<int> preHi(m + 1, 0), preLo(m + 1, top), qHi(m + 1, 0), qLo(m + 1, top), rHi(m + 1, 0), rLo(m + 1, top);
    for (int i = 0; i < m; i++) {
        int s = b[i] + b[2 * m - i];
        preHi[i + 1] = max(preHi[i], s);
        preLo[i + 1] = min(preLo[i], s);
    }
    for (int i = m - 1; i >= 0; i--) {
        int s = b[i + 1] + b[2 * m - i];
        qHi[i] = max(qHi[i + 1], s);
        qLo[i] = min(qLo[i + 1], s);
        int t = b[i] + b[2 * m - 1 - i];
        rHi[i] = max(rHi[i + 1], t);
        rLo[i] = min(rLo[i + 1], t);
    }
    int best = top, who = 0;
    for (int r = 0; r < n; r++) {
        int gap;
        if (r <= m) {
            gap = max(preHi[r], qHi[r]) - min(preLo[r], qLo[r]);  // viz: try
        } else {
            int k = 2 * m - r;
            gap = max(preHi[k], rHi[k]) - min(preLo[k], rLo[k]);  // viz: late
        }
        if (gap <= best) {
            best = gap;
            who = b[r];
        }
    }
    return {best, who};
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<int> a(n);
    for (int& x : a) cin >> x;
    auto [gap, who] = restRider(n, a);
    cout << gap << ' ' << who << '\n';
    return 0;
}
