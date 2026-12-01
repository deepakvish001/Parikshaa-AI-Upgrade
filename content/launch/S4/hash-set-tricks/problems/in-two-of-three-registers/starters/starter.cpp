#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    vector<vector<int>> regs(3);
    for (int r = 0; r < 3; r++) {
        int k;
        cin >> k;
        regs[r].resize(k);
        for (auto &v : regs[r]) cin >> v;
    }
    vector<int> ans;
    // TODO: the different ids that appear in at least 2 of the 3 registers, in increasing order
    cout << ans.size() << '\n';
    for (size_t i = 0; i < ans.size(); i++) cout << ans[i] << (i + 1 < ans.size() ? ' ' : '\n');
    return 0;
}
