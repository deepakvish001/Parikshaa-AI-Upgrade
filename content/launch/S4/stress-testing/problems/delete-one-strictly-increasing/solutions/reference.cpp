#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<long long> a(n);
    for (auto &x : a) cin >> x;
    // Find the first bad place: the first i with a[i] >= a[i + 1] (0-based).
    int bad = -1;
    for (int i = 0; i + 1 < n; i++) {
        bool ok = a[i] < a[i + 1];   // viz: pair
        if (!ok) {
            bad = i;
            break;
        }
    }
    if (bad == -1) {
        // Already strictly increasing: removing reading 1 keeps it so, and 1 is the smallest.
        cout << "YES 1\n";
        return 0;
    }
    // Any removal other than position bad or bad + 1 leaves that bad pair in the line.
    // Try the earlier one first, so the first one that works is the smallest.
    int ans = 0;
    for (int j : {bad, bad + 1}) {
        bool fine = true;
        long long last = -1;   // the last kept value; every reading is at least 1
        for (int k = 0; k < n; k++) {
            if (k == j) continue;
            if (a[k] <= last) {
                fine = false;
                break;
            }
            last = a[k];
        }
        int pos = j + 1;   // viz: try
        if (fine) {
            ans = pos;
            break;
        }
    }
    if (ans) cout << "YES " << ans << '\n';
    else cout << "NO\n";
    return 0;
}
