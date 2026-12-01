#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<int> a(n);
    for (int i = 0; i < n; i++) cin >> a[i];
    int m;
    cin >> m;
    vector<int> b(m);
    for (int i = 0; i < m; i++) cin >> b[i];
    // 1 ordered map of differences: +1 for every token entry, -1 for every plate entry.
    // std::map keeps the keys sorted, so the first nonzero key is the smallest one.
    map<int, int> diff;
    for (int x : a) {
        diff[x]++;  // viz: add
    }
    for (int x : b) {
        diff[x]--;  // viz: sub
    }
    int smallest = -1;
    for (auto& [x, d] : diff) {
        if (d != 0 && (smallest == -1 || x < smallest)) {
            smallest = x;  // viz: differ
        }
    }
    if (smallest == -1) cout << "YES\n";
    else cout << "NO " << smallest << "\n";
    return 0;
}
