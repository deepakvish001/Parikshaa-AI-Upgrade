#include <bits/stdc++.h>
using namespace std;

// Bug: lets k run from 0 to n, so 1 partner may get no days at all. With losses in the
// list, an empty side can give a smaller gap: on sample 2 (5 -5) it prints 0 0, a split
// the statement does not allow, instead of 10 1.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<long long> a(n);
    long long total = 0;
    for (auto& x : a) {
        cin >> x;
        total += x;
    }
    long long best = -1, pre = 0;
    int best_k = 0;
    for (int k = 0; k <= n; k++) {
        if (k > 0) pre += a[k - 1];
        long long diff = llabs(2 * pre - total);
        if (best < 0 || diff < best) {
            best = diff;
            best_k = k;
        }
    }
    cout << best << " " << best_k << "\n";
    return 0;
}
