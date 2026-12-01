#include <bits/stdc++.h>
using namespace std;

// Correct answers, but too slow: every window builds a new set of its k numbers. With n = 10^5
// and k = 5 * 10^4 that is about 5 * 10^4 windows of 5 * 10^4 set inserts, 2.5 * 10^9 inserts.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, k;
    cin >> n >> k;
    vector<int> a(n);
    for (auto& x : a) cin >> x;
    int good = 0;
    for (int s = 0; s + k <= n; s++) {
        set<int> seen(a.begin() + s, a.begin() + s + k);
        if ((int)seen.size() == k) good++;
    }
    cout << good << "\n";
    return 0;
}
