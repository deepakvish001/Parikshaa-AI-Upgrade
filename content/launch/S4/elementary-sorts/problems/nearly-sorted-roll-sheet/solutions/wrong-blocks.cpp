#include <bits/stdc++.h>
using namespace std;

// Mistake: "every roll is within k places, so sorting each block of k + 1 rolls on its own
// is enough". A roll near the end of one block can belong in the next block, so the blocks
// are each sorted but the sheet is not.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, k;
    cin >> n >> k;
    vector<int> a(n);
    for (auto& x : a) cin >> x;
    for (int s = 0; s < n; s += k + 1) sort(a.begin() + s, a.begin() + min(n, s + k + 1));
    for (int i = 0; i < n; i++) cout << a[i] << (i + 1 < n ? ' ' : '\n');
    return 0;
}
