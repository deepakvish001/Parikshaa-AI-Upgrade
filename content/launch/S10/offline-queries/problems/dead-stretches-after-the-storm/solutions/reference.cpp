#include <bits/stdc++.h>
using namespace std;

// section i has strength a[i - 1]; question j looks at sections ls[j]..rs[j] with force ws[j].
vector<int> deadStretches(const vector<int>& a, const vector<int>& ls, const vector<int>& rs, const vector<int>& ws) {
    int n = a.size(), q = ls.size();
    vector<int> tree(n + 1, 0), on, order(q), answer(q, 0);
    auto add = [&](int i, int v) {
        for (; i <= n; i += i & -i) tree[i] += v;
    };
    auto total = [&](int i) {
        int s = 0;
        for (; i > 0; i -= i & -i) s += tree[i];
        return s;
    };
    for (int i = 1; i < n; i++)
        if (a[i - 1] > a[i]) on.push_back(i);
    vector<int> off = on;
    sort(on.begin(), on.end(), [&](int x, int y) { return a[x] < a[y]; });
    sort(off.begin(), off.end(), [&](int x, int y) { return a[x - 1] < a[y - 1]; });
    iota(order.begin(), order.end(), 0);
    sort(order.begin(), order.end(), [&](int x, int y) { return ws[x] < ws[y]; });
    size_t x = 0, y = 0;
    for (int j : order) {
        int w = ws[j], l = ls[j], r = rs[j];
        while (x < on.size() && a[on[x]] < w) {
            add(on[x] + 1, 1);  // viz: on
            x++;
        }
        while (y < off.size() && a[off[y] - 1] < w) {
            add(off[y] + 1, -1);  // viz: off
            y++;
        }
        answer[j] = (a[l - 1] < w) + total(r) - total(l);  // viz: ask
    }
    return answer;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, q;
    cin >> n >> q;
    vector<int> a(n), ls(q), rs(q), ws(q);
    for (int& x : a) cin >> x;
    for (int i = 0; i < q; i++) cin >> ls[i] >> rs[i] >> ws[i];
    for (int x : deadStretches(a, ls, rs, ws)) cout << x << '\n';
    return 0;
}
