#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, q;
    cin >> n >> q;
    vector<long long> a(n + 1);
    for (int i = 1; i <= n; i++) cin >> a[i];
    // d[i] is how much the total raise changes from worker i - 1 to worker i. n + 2 boxes.
    vector<long long> d(n + 2, 0);
    for (int j = 0; j < q; j++) {
        int l, r;
        long long x;
        cin >> l >> r >> x;
        d[l] += x;
        d[r + 1] -= x;  // viz: add
    }
    // run is the total raise of worker i; the final pay is the starting pay plus run.
    // A pay can reach about 10^14 in size, so everything is long long.
    long long best = LLONG_MIN, run = 0;
    int who = 0;
    for (int i = 1; i <= n; i++) {
        run += d[i];
        long long pay = a[i] + run;  // viz: pay
        if (pay > best) {  // strictly larger: on a tie the smaller index stays
            best = pay;
            who = i;  // viz: better
        }
    }
    cout << best << " " << who << "\n";
    return 0;
}
