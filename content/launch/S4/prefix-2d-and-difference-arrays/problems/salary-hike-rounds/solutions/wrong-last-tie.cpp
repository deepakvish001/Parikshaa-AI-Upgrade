#include <bits/stdc++.h>
using namespace std;

// Mistake: replaces the best on ">=" instead of ">". On a tie the later worker wins, but the
// statement asks for the smallest index.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, q;
    cin >> n >> q;
    vector<long long> a(n + 1), d(n + 2, 0);
    for (int i = 1; i <= n; i++) cin >> a[i];
    for (int j = 0; j < q; j++) {
        int l, r;
        long long x;
        cin >> l >> r >> x;
        d[l] += x;
        d[r + 1] -= x;
    }
    long long best = LLONG_MIN, run = 0;
    int who = 0;
    for (int i = 1; i <= n; i++) {
        run += d[i];
        long long pay = a[i] + run;
        if (pay >= best) {
            best = pay;
            who = i;
        }
    }
    cout << best << " " << who << "\n";
    return 0;
}
