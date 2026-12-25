#include <bits/stdc++.h>
using namespace std;

static vector<long long> old_, now_, gain;
static int sz;

void solve(int lo, int hi, int a, int b) {
    if (lo > hi) return;
    int x = (lo + hi) / 2, pick = a;
    long long top = LLONG_MIN;
    for (int y = max(a, x - sz); y <= min(b, x - 1); y++) {
        long long value = (int)(old_[y] + gain[x - y]);
        if (value > top) { top = value; pick = y; }
    }
    now_[x] = max(now_[x], top);
    solve(lo, x - 1, a, pick);  // viz: fill
    solve(x + 1, hi, pick, b);
}

// Field i earns blocks[i] = {loads, rate} pairs and costs fee[i] once. Return the largest total.
long long bestEarning(int m, int W, const vector<long long>& fee, const vector<vector<pair<int, int>>>& blocks) {
    old_.assign(W + 1, 0);
    for (int i = 0; i < m; i++) {
        gain.assign(1, -fee[i]);
        for (auto [loads, rate] : blocks[i])
            for (int j = 0; j < loads; j++) gain.push_back(gain.back() + rate);
        sz = gain.size() - 1;
        now_ = old_;
        solve(1, W, 0, W - 1);
        old_ = now_;
    }
    return old_[W];
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int m, W;
    cin >> m >> W;
    vector<long long> fee(m);
    vector<vector<pair<int, int>>> blocks(m);
    for (int i = 0; i < m; i++) {
        int s;
        cin >> fee[i] >> s;
        blocks[i].resize(s);
        for (auto& [loads, rate] : blocks[i]) cin >> loads >> rate;
    }
    cout << bestEarning(m, W, fee, blocks) << '\n';
    return 0;
}
