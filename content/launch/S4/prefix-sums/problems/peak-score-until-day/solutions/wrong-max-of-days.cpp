#include <bits/stdc++.h>
using namespace std;

// Bug: takes the prefix maximum of the daily points a[i] instead of the running totals T[i].
// The best single day is not the best score: 5 then 4 gives a best day of 5 but a score of 9.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, q;
    cin >> n >> q;
    vector<long long> best(n + 1);
    for (int i = 1; i <= n; i++) {
        long long x;
        cin >> x;
        best[i] = (i == 1) ? x : max(best[i - 1], x);
    }
    string out;
    while (q--) {
        int r;
        cin >> r;
        out += to_string(best[r]) + '\n';
    }
    cout << out;
    return 0;
}
