#include <bits/stdc++.h>
using namespace std;

long long fewestLaddoos(const vector<int>& a, const vector<int>& b, int k) {
    const long long NONE = LLONG_MAX;
    vector<long long> best(k, NONE);
    best[0] = 0;
    for (int i = 0; i < (int)a.size(); i++) {
        vector<long long> nw(k, NONE);
        for (int tray : {a[i], b[i]}) {
            int shift = tray % k;  // viz: tray
            for (int r = 0; r < k; r++) {
                if (best[r] == NONE) continue;
                int s = (r + shift) % k;
                nw[s] = std::min(nw[s], best[r] + tray);
            }
        }
        best = nw;
    }
    return best[0] == NONE ? -1 : (int)best[0];
}

int main() {
    int n, k;
    cin >> n >> k;
    vector<int> a(n), b(n);
    for (int i = 0; i < n; i++) cin >> a[i] >> b[i];
    cout << fewestLaddoos(a, b, k) << '\n';
    return 0;
}
