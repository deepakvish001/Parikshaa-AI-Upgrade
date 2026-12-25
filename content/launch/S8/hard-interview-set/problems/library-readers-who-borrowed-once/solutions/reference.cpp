#include <bits/stdc++.h>
using namespace std;

vector<int> onceOnly(const vector<int>& ids, const vector<pair<int, int>>& queries) {
    int n = ids.size(), q = queries.size();
    vector<int> tree(n + 1, 0), order(q), answers(q);
    auto add = [&](int i, int v) {
        for (; i <= n; i += i & -i) tree[i] += v;
    };
    auto upto = [&](int i) {
        int s = 0;
        for (; i; i &= i - 1) s += tree[i];
        return s;
    };
    iota(order.begin(), order.end(), 0);
    sort(order.begin(), order.end(), [&](int a, int b) { return queries[a].second < queries[b].second; });
    unordered_map<int, pair<int, int>> seen;
    int nxt = 0;
    for (int r = 1; r <= n; r++) {
        auto& at = seen[ids[r - 1]];
        int p1 = at.first, p2 = at.second;
        if (p1) add(p1, -2);
        if (p2) add(p2, 1);
        add(r, 1);  // viz: entry
        at = {r, p1};
        while (nxt < q && queries[order[nxt]].second == r) {
            int j = order[nxt++];
            answers[j] = upto(r) - upto(queries[j].first - 1);  // viz: answer
        }
    }
    return answers;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, q;
    cin >> n >> q;
    vector<int> ids(n);
    for (int& x : ids) cin >> x;
    vector<pair<int, int>> queries(q);
    for (auto& p : queries) cin >> p.first >> p.second;
    for (int a : onceOnly(ids, queries)) cout << a << '\n';
    return 0;
}
