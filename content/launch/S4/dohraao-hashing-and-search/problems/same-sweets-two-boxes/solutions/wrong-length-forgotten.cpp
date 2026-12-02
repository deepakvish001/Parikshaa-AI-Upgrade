#include <bits/stdc++.h>
using namespace std;

// Mistake: sorts both boxes and compares them place by place up to the shorter length, but forgets
// that the boxes can have different sizes. If the shorter box matches the start of the longer one,
// it prints YES.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m;
    cin >> n >> m;
    vector<int> a(n), b(m);
    for (auto& x : a) cin >> x;
    for (auto& y : b) cin >> y;
    sort(a.begin(), a.end());
    sort(b.begin(), b.end());
    for (int k = 0; k < min(n, m); k++) {
        if (a[k] != b[k]) {
            cout << "NO " << min(a[k], b[k]) << "\n";
            return 0;
        }
    }
    cout << "YES\n";
    return 0;
}
