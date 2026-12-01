#include <bits/stdc++.h>
using namespace std;

// Correct but too slow: for every different id, it searches each register from start to end.
// With 1.5 * 10^5 ids in all, that is about 10^10 steps.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    vector<vector<int>> regs(3);
    vector<int> all;
    for (int r = 0; r < 3; r++) {
        int k;
        cin >> k;
        regs[r].resize(k);
        for (auto &v : regs[r]) {
            cin >> v;
            all.push_back(v);
        }
    }
    vector<int> ids;
    for (int x : all) {
        bool dup = false;
        for (int y : ids)
            if (y == x) { dup = true; break; }
        if (!dup) ids.push_back(x);
    }
    vector<int> ans;
    for (int x : ids) {
        int c = 0;
        for (int r = 0; r < 3; r++)
            if (find(regs[r].begin(), regs[r].end(), x) != regs[r].end()) c++;
        if (c >= 2) ans.push_back(x);
    }
    sort(ans.begin(), ans.end());
    cout << ans.size() << '\n';
    for (size_t i = 0; i < ans.size(); i++) cout << ans[i] << (i + 1 < ans.size() ? ' ' : '\n');
    return 0;
}
