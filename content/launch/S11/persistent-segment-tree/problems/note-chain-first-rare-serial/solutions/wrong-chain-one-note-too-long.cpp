#include <bits/stdc++.h>
using namespace std;

struct Node {
    int l, r, low;
};
static Node T[500005];
static int used = 1;

static int put(int old, int lo, int hi, int pos, int value) {
    int node = used++;
    T[node] = T[old];
    if (lo == hi) {
        T[node].low = value;
        return node;
    }
    int mid = (lo + hi) / 2;
    if (pos <= mid) T[node].l = put(T[old].l, lo, mid, pos, value);
    else T[node].r = put(T[old].r, mid + 1, hi, pos, value);
    T[node].low = min(T[T[node].l].low, T[T[node].r].low);
    return node;
}
// s[1..n] serials, p[2..n] parents; question i is locked as x[i], y[i]. Return the answers.
vector<int> missingSerial(int n, int t, const vector<int>& s, const vector<int>& p, int q, const vector<int>& x,
                          const vector<int>& y) {
    used = 1;
    int top = n + 1;
    vector<vector<int>> children(n + 1), mentions(n + 1);
    for (int i = 2; i <= n; i++) children[p[i]].push_back(i);
    vector<int> root(n + 1, 0), depth(n + 1, 0), todo{1}, answers;
    while (!todo.empty()) {
        int v = todo.back();
        todo.pop_back();
        if (v < 0) {
            mentions[s[-v]].pop_back();
            continue;
        }
        depth[v] = depth[p[v]] + 1;
        vector<int>& seen = mentions[s[v]];
        seen.push_back(depth[v]);
        root[v] = root[p[v]];
        if ((int)seen.size() >= t) root[v] = put(root[p[v]], 1, top, s[v], seen[seen.size() - t]);
        todo.push_back(-v);
        for (int child : children[v]) todo.push_back(child);
    }
    int last = 0;
    for (int i = 0; i < q; i++) {
        int v = x[i] ^ last, m = y[i] ^ last;
        int limit = max(1, depth[v] - m);
        int node = root[v], lo = 1, hi = top;
        while (lo < hi) {
            int mid = (lo + hi) / 2;
            if (T[T[node].l].low < limit) node = T[node].l, hi = mid;
            else node = T[node].r, lo = mid + 1;
        }
        last = lo;
        answers.push_back(lo);  // viz: unlock
    }
    return answers;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, q, t;
    cin >> n >> q >> t;
    vector<int> s(n + 1, 0), p(n + 1, 0), x(q), y(q);
    for (int i = 1; i <= n; i++) cin >> s[i];
    for (int i = 2; i <= n; i++) cin >> p[i];
    for (int i = 0; i < q; i++) cin >> x[i] >> y[i];
    for (int value : missingSerial(n, t, s, p, q, x, y)) cout << value << '\n';
    return 0;
}
