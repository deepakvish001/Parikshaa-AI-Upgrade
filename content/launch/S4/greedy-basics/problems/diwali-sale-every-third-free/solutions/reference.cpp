#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<long long> p(n);
    for (auto& x : p) cin >> x;
    // Dearest first. Then bills are taken 3 at a time from the top: in every full bill of 3 the
    // third item, the cheapest of the 3, is free. The last bill may have 1 or 2 items, all paid.
    sort(p.begin(), p.end(), greater<long long>());  // viz: sorted
    long long pay = 0, freed = 0;  // up to 2 * 10^14, so long long
    for (int i = 0; i < n; i++) {
        if (i % 3 == 2) {
            freed += p[i];  // viz: free
        } else {
            pay += p[i];  // viz: pay
        }
    }
    cout << pay << "\n";
    return 0;
}
