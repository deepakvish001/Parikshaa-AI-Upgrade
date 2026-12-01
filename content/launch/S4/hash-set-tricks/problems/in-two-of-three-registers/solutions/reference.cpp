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
    unordered_map<int, int> cnt;   // member id -> in how many registers it appears
    cnt.reserve(1 << 19);
    for (int r = 0; r < 3; r++) {
        unordered_set<int> once(regs[r].begin(), regs[r].end());   // each register counts an id once
        for (int x : once) {
            cnt[x]++;   // viz: mark
        }
    }
    vector<int> ans;
    for (auto &kv : cnt)
        if (kv.second >= 2) ans.push_back(kv.first);
    sort(ans.begin(), ans.end());
    string out = to_string(ans.size()) + "\n";
    for (size_t i = 0; i < ans.size(); i++) {
        out += to_string(ans[i]);
        out += (i + 1 < ans.size() ? ' ' : '\n');
    }
    cout << out;
    return 0;
}
