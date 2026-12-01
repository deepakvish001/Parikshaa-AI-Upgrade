#include <bits/stdc++.h>
using namespace std;

// Wrong: after every comparison it moves both pointers. A long slot of one person that meets
// two slots of the other person is used only once, so common slots are lost.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int t;
    cin >> t;
    while (t--) {
        int n, m;
        cin >> n >> m;
        vector<pair<long long, long long>> a(n), b(m);
        for (auto& s : a) cin >> s.first >> s.second;
        for (auto& s : b) cin >> s.first >> s.second;
        vector<pair<long long, long long>> res;
        int i = 0, j = 0;
        while (i < n && j < m) {
            long long lo = std::max(a[i].first, b[j].first);
            long long hi = std::min(a[i].second, b[j].second);
            if (lo < hi) res.push_back({lo, hi});
            i++;
            j++;
        }
        cout << res.size() << "\n";
        for (auto& s : res) cout << s.first << " " << s.second << "\n";
    }
    return 0;
}
