#include <bits/stdc++.h>
using namespace std;

const long long LOW = -(1LL << 60);
struct Table {
    long long v[3][3];
};
Table leafOf(long long x) {
    Table t = {{{0, x, LOW}, {0, LOW, x}, {0, LOW, LOW}}};
    return t;
}
Table join(const Table& s, const Table& t) {
    Table r;
    for (int i = 0; i < 3; i++)
        for (int j = 0; j < 3; j++)
            r.v[i][j] = max({s.v[i][0] + t.v[0][j], s.v[i][1] + t.v[1][j], s.v[i][2] + t.v[2][j]});
    return r;
}
// a is 0-based; change j sets panel p[j] (1-based) to w[j]. Return the answers.
vector<long long> bestEarnings(int n, const vector<int>& a, const vector<int>& p, const vector<int>& w) {
    int size = 1;
    while (size < n) size *= 2;
    Table same = {{{0, LOW, LOW}, {LOW, 0, LOW}, {LOW, LOW, 0}}};
    vector<Table> tree(2 * size, same);
    for (int i = 0; i < n; i++) tree[size + i] = leafOf(a[i]);
    for (int node = size - 1; node > 0; node--) tree[node] = join(tree[2 * node], tree[2 * node + 1]);
    vector<long long> answers;
    for (size_t j = 0; j < p.size(); j++) {
        int node = size + p[j] - 1;
        tree[node] = leafOf(w[j]);  // viz: set
        for (node >>= 1; node; node >>= 1) tree[node] = join(tree[2 * node], tree[2 * node + 1]);
        answers.push_back(max({tree[1].v[0][0], tree[1].v[1][1], tree[1].v[2][2]}));  // viz: ask
    }
    return answers;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, q;
    cin >> n >> q;
    vector<int> a(n), p(q), w(q);
    for (int& t : a) cin >> t;
    for (int j = 0; j < q; j++) cin >> p[j] >> w[j];
    for (long long x : bestEarnings(n, a, p, w)) cout << x << '\n';
    return 0;
}
