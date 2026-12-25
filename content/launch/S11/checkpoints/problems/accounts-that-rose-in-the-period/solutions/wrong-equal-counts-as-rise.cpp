#include <bits/stdc++.h>
using namespace std;

// account[i], balance[i] for i = 1..n; queries holds {l, r}. Return one count for each.
vector<int> risenAccounts(int n, const vector<int>& account, const vector<int>& balance,
                          const vector<pair<int, int>>& queries) {
    vector<int> prv(n + 1, 0), last(n + 1, 0), tree(n + 2, 0), answer(queries.size(), 0);
    vector<vector<int>> st(n + 1), opensAt(n + 1), asked(n + 1);
    for (int i = 1; i <= n; i++) {
        int a = account[i];
        prv[i] = last[a];
        last[a] = i;
        while (!st[a].empty() && balance[st[a].back()] <= balance[i]) {
            opensAt[i].push_back(st[a].back());
            st[a].pop_back();
        }
        st[a].push_back(i);
    }
    for (int k = 0; k < (int)queries.size(); k++) asked[queries[k].second].push_back(k);
    auto add = [&](int p, int v) {
        for (; p <= n; p += p & -p) tree[p] += v;
    };
    for (int r = 1; r <= n; r++) {
        for (int i : opensAt[r]) {
            add(prv[i] + 1, 1);  // viz: open
            add(i + 1, -1);
        }
        for (int k : asked[r]) {
            int total = 0;
            for (int p = queries[k].first; p > 0; p &= p - 1) total += tree[p];
            answer[k] = total;  // viz: ask
        }
    }
    return answer;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, q;
    cin >> n >> q;
    vector<int> account(n + 1, 0), balance(n + 1, 0);
    for (int i = 1; i <= n; i++) cin >> account[i] >> balance[i];
    vector<pair<int, int>> queries(q);
    for (auto& [l, r] : queries) cin >> l >> r;
    for (int v : risenAccounts(n, account, balance, queries)) cout << v << '\n';
    return 0;
}
