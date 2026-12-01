#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m;
    cin >> n >> m;
    // d has n + 2 boxes: stops 1..n, plus d[n + 1] for a group that rides to the last stop.
    vector<long long> d(n + 2, 0);
    vector<long long> load(n + 1, 0);
    for (int j = 0; j < m; j++) {
        int l, r;
        long long x;
        cin >> l >> r >> x;
        d[l] += x;  // x people get on at stop l
        d[r + 1] -= x;  // viz: add
    }
    // The load at stop i is d[1] + d[2] + ... + d[i]: a running total, one pass.
    long long run = 0;
    for (int i = 1; i <= n; i++) {
        run += d[i];
        load[i] = run;  // viz: stop
    }
    string out;
    for (int i = 1; i <= n; i++) {
        out += to_string(load[i]);
        out += (i == n ? '\n' : ' ');
    }
    cout << out;
    return 0;
}
