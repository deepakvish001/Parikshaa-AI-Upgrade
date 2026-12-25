#include <bits/stdc++.h>
using namespace std;

// changes[k-1] = {p, h, x} makes plan k. asks[j] = {v, l, r}. Return the answers.
vector<long long> planTotals(int n, const vector<int>& load, const vector<array<int, 3>>& changes, const vector<array<int, 3>>& asks) {
    int m = changes.size();
    vector<vector<int>> children(m + 1), questions(m + 1);
    for (int k = 1; k <= m; k++) children[changes[k - 1][0]].push_back(k);
    for (int j = 0; j < (int)asks.size(); j++) questions[asks[j][0]].push_back(j);
    vector<int> value(n + 1, 0), old(m + 1, 0);
    vector<long long> tree(n + 1, 0), answer(asks.size());
    auto add = [&](int i, long long delta) {
        for (; i <= n; i += i & -i) tree[i] += delta;
    };
    auto prefix = [&](int i) {
        long long total = 0;
        for (; i; i &= i - 1) total += tree[i];
        return total;
    };
    for (int i = 1; i <= n; i++) {
        value[i] = load[i - 1];
        add(i, value[i]);
    }
    vector<int> stack = {0};
    while (!stack.empty()) {
        int k = stack.back();
        stack.pop_back();
        if (k >= 0) {
            if (k) {
                int h = changes[k - 1][1], x = changes[k - 1][2];
                old[k] = value[h];
                add(h, x - value[h]);
                value[h] = x;  // viz: enter
                stack.push_back(~k);
            }
            for (int j : questions[k]) answer[j] = prefix(asks[j][2]) - prefix(asks[j][1] - 1);
            for (int c : children[k]) stack.push_back(c);
        } else {
            k = ~k;
            int h = changes[k - 1][1];
            add(h, old[k] - value[h]);
            value[h] = old[k];  // viz: leave
        }
    }
    return answer;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m, q;
    cin >> n >> m >> q;
    vector<int> load(n);
    for (int& v : load) cin >> v;
    vector<array<int, 3>> changes(m), asks(q);
    for (auto& c : changes) cin >> c[0] >> c[1] >> c[2];
    for (auto& a : asks) cin >> a[0] >> a[1] >> a[2];
    for (long long v : planTotals(n, load, changes, asks)) cout << v << ' ';
    cout << '\n';
    return 0;
}
