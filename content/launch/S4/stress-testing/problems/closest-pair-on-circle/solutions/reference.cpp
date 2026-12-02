#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    long long L;
    cin >> n >> L;
    vector<long long> p(n);
    for (auto &x : p) cin >> x;
    sort(p.begin(), p.end());
    // Around the track, the lamps in sorted order cut it into n arcs: the n - 1 gaps between
    // neighbours, and the wrap-around arc from the last lamp past the gate to the first.
    long long ans = L;
    for (int i = 1; i < n; i++) {
        long long gap = p[i] - p[i - 1];
        ans = min(ans, gap);   // viz: gap
    }
    long long wrap = L - p[n - 1] + p[0];
    ans = min(ans, wrap);   // viz: wrap
    cout << ans << '\n';
    return 0;
}
