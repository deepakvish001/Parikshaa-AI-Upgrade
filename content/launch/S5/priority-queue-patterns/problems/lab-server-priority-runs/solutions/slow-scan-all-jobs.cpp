#include <bits/stdc++.h>
using namespace std;

// Slow idea: no heap. Every time the server is free, scan all n jobs for the best one that has
// arrived and not run yet. That is n scans of n jobs: 2.5 * 10^9 checks when n = 50000.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<long long> a(n), d(n);
    vector<int> p(n);
    for (int i = 0; i < n; i++) cin >> a[i] >> d[i] >> p[i];
    vector<char> ran(n, 0);
    long long t = 0, wait = 0;
    vector<int> order;
    for (int step = 0; step < n; step++) {
        int best = -1;
        long long nextArrival = LLONG_MAX;
        for (int i = 0; i < n; i++) {
            if (ran[i]) continue;
            if (a[i] > t) {
                nextArrival = min(nextArrival, a[i]);
                continue;
            }
            if (best < 0 || p[i] > p[best] || (p[i] == p[best] && (a[i] < a[best] || (a[i] == a[best] && i < best)))) best = i;
        }
        if (best < 0) {
            t = nextArrival;
            step--;
            continue;
        }
        ran[best] = 1;
        wait += t - a[best];
        t += d[best];
        order.push_back(best + 1);
    }
    for (int i = 0; i < n; i++) cout << order[i] << (i + 1 < n ? ' ' : '\n');
    cout << wait << '\n';
    return 0;
}
