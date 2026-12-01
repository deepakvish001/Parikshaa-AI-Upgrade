#include <bits/stdc++.h>
using namespace std;

// Bug: from every start l it grows the stretch only while the OR keeps changing, and stops at the
// first day that adds no new bit, as if the OR could never change again. With 1 0 2 the start 1
// stops at 1 0 (still 1) and never sees 1 0 2 = 3.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<int> a(n);
    for (int i = 0; i < n; i++) cin >> a[i];
    vector<int> all;
    for (int l = 0; l < n; l++) {
        int acc = a[l];
        all.push_back(acc);
        for (int r = l + 1; r < n; r++) {
            int y = acc | a[r];
            if (y == acc) break;
            acc = y;
            all.push_back(acc);
        }
    }
    sort(all.begin(), all.end());
    cout << (unique(all.begin(), all.end()) - all.begin()) << '\n';
    return 0;
}
