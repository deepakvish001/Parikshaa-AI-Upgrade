#include <bits/stdc++.h>
using namespace std;

// Correct but too slow: the OR of every stretch l..r, built from every start l, into a hash set.
// That is n(n + 1)/2 stretches, about 10^10 for 1.4 * 10^5 days and 2 * 10^10 for 2 * 10^5 days.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<int> a(n);
    for (int i = 0; i < n; i++) cin >> a[i];
    unordered_set<int> seen;
    for (int l = 0; l < n; l++) {
        int acc = 0;
        for (int r = l; r < n; r++) {
            acc |= a[r];
            seen.insert(acc);
        }
    }
    cout << seen.size() << '\n';
    return 0;
}
