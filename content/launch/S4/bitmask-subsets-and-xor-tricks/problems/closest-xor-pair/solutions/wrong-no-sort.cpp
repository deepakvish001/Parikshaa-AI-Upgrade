#include <bits/stdc++.h>
using namespace std;

// Bug: compares only neighbours in the input order, without sorting first. The "best pair is
// next to each other" fact holds only after sorting.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<int> a(n);
    for (int i = 0; i < n; i++) cin >> a[i];
    int best = (1 << 30) - 1;
    for (int i = 1; i < n; i++) best = min(best, a[i - 1] ^ a[i]);
    cout << best << '\n';
    return 0;
}
