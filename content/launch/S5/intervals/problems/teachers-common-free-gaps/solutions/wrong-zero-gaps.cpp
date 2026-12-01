#include <bits/stdc++.h>
using namespace std;

// Wrong: opens a free window when l >= cur, so a busy period that starts exactly when the busy time so far
// ends gives an empty window like "120 120".
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int t;
    cin >> t;
    while (t--) {
        int k, s, e;
        cin >> k >> s >> e;
        vector<pair<int, int>> busy;
        for (int i = 0; i < k; i++) {
            int c;
            cin >> c;
            for (int j = 0; j < c; j++) {
                int l, r;
                cin >> l >> r;
                busy.push_back({l, r});
            }
        }
        sort(busy.begin(), busy.end());
        vector<pair<int, int>> res;
        int cur = s;
        for (auto& b : busy) {
            if (b.first >= cur && cur < e) res.push_back({cur, std::min(b.first, e)});
            cur = std::max(cur, b.second);
        }
        if (cur < e) res.push_back({cur, e});
        cout << res.size() << "\n";
        for (auto& w : res) cout << w.first << " " << w.second << "\n";
    }
    return 0;
}
