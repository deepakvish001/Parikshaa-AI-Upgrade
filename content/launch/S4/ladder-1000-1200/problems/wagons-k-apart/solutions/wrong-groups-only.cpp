#include <bits/stdc++.h>
using namespace std;

// Mistake: checks only that every group is in order after sorting it, which is always true,
// and forgets that the groups must also fit together. It prints YES for every test.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int t;
    cin >> t;
    while (t--) {
        int n, k;
        cin >> n >> k;
        vector<long long> a(n);
        for (auto &x : a) cin >> x;
        bool ok = true;
        for (int r = 0; r < k; r++) {
            vector<long long> g;
            for (int i = r; i < n; i += k) g.push_back(a[i]);
            sort(g.begin(), g.end());
            for (size_t j = 0; j + 1 < g.size(); j++)
                if (g[j] > g[j + 1]) ok = false;
        }
        cout << (ok ? "YES" : "NO") << "\n";
    }
    return 0;
}
