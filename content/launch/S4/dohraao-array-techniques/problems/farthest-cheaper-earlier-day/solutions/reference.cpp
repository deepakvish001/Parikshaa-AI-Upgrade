#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<long long> a(n);
    for (auto& x : a) cin >> x;
    // low[i] = cheapest price on days 0..i; high[j] = dearest price on days j..n-1.
    vector<long long> low(a), high(a);
    for (int i = 1; i < n; i++) low[i] = min(low[i - 1], a[i]);
    for (int j = n - 2; j >= 0; j--) high[j] = max(high[j + 1], a[j]);
    int best = 0;
    int i = 0, j = 0;
    while (i < n && j < n) {
        if (low[i] <= high[j]) {  // some day <= i is at most some day >= j: a gap of j - i works
            best = max(best, j - i);  // viz: fits
            j++;
        } else {
            i++;  // viz: skip
        }
    }
    cout << best << "\n";
    return 0;
}
