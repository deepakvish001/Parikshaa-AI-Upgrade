#include <bits/stdc++.h>
using namespace std;

// Mistake: the tie rule is reversed. On an equal difference it keeps the larger sum, so with
// sums T - d and T + d it prints the heavier pair instead of the lighter one.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    long long t;
    cin >> n >> t;
    vector<long long> a(n);
    for (auto& v : a) cin >> v;
    long long bd = 4000000000LL, bs = 0, bx = 0, by = 0;
    int l = 0, r = n - 1;
    while (l < r) {
        long long s = a[l] + a[r];
        long long d = llabs(s - t);
        if (d < bd || (d == bd && (s > bs || (s == bs && a[l] < bx)))) {
            bd = d; bs = s; bx = a[l]; by = a[r];
        }
        if (s < t) l++;
        else r--;
    }
    cout << bd << " " << bx << " " << by << "\n";
    return 0;
}
