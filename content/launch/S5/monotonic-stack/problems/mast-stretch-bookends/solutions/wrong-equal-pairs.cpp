#include <bits/stdc++.h>
using namespace std;

// Counts, for every height, all pairs of masts with that height (k(k + 1) / 2 including single masts),
// ignoring that a taller mast between them breaks the stretch.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    map<int, long long> cnt;
    for (int i = 0; i < n; i++) {
        int x;
        cin >> x;
        cnt[x]++;
    }
    long long total = 0;
    for (auto& [v, k] : cnt) total += k * (k + 1) / 2;
    cout << total << '\n';
    return 0;
}
