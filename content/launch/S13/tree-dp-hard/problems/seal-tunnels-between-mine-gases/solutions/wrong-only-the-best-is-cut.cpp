#include <bits/stdc++.h>
using namespace std;

// up[i], w[i] for i = 2..n and gas[i] for i = 1..n. Return the least cost.
long long leastSealing(int n, const vector<int>& up, const vector<long long>& w, const vector<int>& gas) {
    vector<unordered_map<int, long long>> bag(n + 1);
    vector<long long> off(n + 1, 0), top(n + 1, 0);
    long long total = 0;
    for (int v = n; v >= 1; v--) {
        long long pull = top[v];
        if (gas[v]) {
            auto it = bag[v].find(gas[v]);
            pull = it == bag[v].end() ? 0 : max(0LL, it->second + off[v]);
            bag[v] = unordered_map<int, long long>();
            bag[v][gas[v]] = w[v];
            off[v] = 0;
            top[v] = w[v];
        } else if (top[v] > w[v]) {
            for (auto& [kind, raw] : bag[v]) raw = min(raw, w[v] - off[v]);
            top[v] = w[v];
        }
        total -= pull;  // viz: take
        if (v == 1) break;
        int p = up[v];
        total += top[v];
        if (bag[v].size() > bag[p].size()) {
            swap(bag[v], bag[p]);
            swap(off[v], off[p]);
            swap(top[v], top[p]);
        }
        for (const auto& [kind, raw] : bag[v]) {
            long long extra = raw + off[v];
            if (extra <= 0) continue;
            long long& cell = bag[p].try_emplace(kind, -off[p]).first->second;
            cell = max(cell, -off[p]) + extra;
            top[p] = max(top[p], cell + off[p]);
        }
        bag[v] = unordered_map<int, long long>();
    }
    return total;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<int> gas(n + 1), up(n + 1);
    vector<long long> w(n + 1);
    for (int i = 1; i <= n; i++) cin >> gas[i];
    for (int i = 2; i <= n; i++) cin >> up[i] >> w[i];
    cout << leastSealing(n, up, w, gas) << '\n';
    return 0;
}
