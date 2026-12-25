#include <bits/stdc++.h>
using namespace std;

struct Sum {
    long long total, pre, suf, best;
};
struct Node {
    int l, r;
    Sum s;
};
static const long long NEG = -1000000000000000000LL;
static Node T[1000005];
static int used = 1;

static Sum joinSum(const Sum& a, const Sum& b) {
    return {max(NEG, a.total + b.total), max(a.pre, a.total + b.pre), max(b.suf, b.total + a.suf),
            max({a.best, b.best, a.suf + b.pre})};
}

static int put(int old, int lo, int hi, int pos, long long x) {
    int node = used++;
    T[node] = T[old];
    if (lo == hi) {
        T[node].s = {x, x, x, x};
        return node;
    }
    int mid = (lo + hi) / 2;
    if (pos <= mid) T[node].l = put(T[old].l, lo, mid, pos, x);
    else T[node].r = put(T[old].r, mid + 1, hi, pos, x);
    T[node].s = joinSum(T[T[node].l].s, T[T[node].r].s);
    return node;
}

static Sum readRange(int node, int lo, int hi, int first, int last) {
    if (!node || (first <= lo && hi <= last)) return T[node].s;
    int mid = (lo + hi) / 2;
    if (last <= mid) return readRange(T[node].l, lo, mid, first, last);
    if (first > mid) return readRange(T[node].r, mid + 1, hi, first, last);
    return joinSum(readRange(T[node].l, lo, mid, first, last), readRange(T[node].r, mid + 1, hi, first, last));
}
// g[0..n-1] gains, y[0..n-1] opening years; question i is l[i], r[i], year[i]. Return (ok, best) pairs.
vector<pair<int, long long>> bestBlock(int n, const vector<int>& g, const vector<int>& y, int q, const vector<int>& l,
                                       const vector<int>& r, const vector<int>& year) {
    used = 1;
    T[0] = {0, 0, {NEG, NEG, NEG, NEG}};
    vector<pair<int, int>> order;
    for (int i = 0; i < n; i++) order.push_back({y[i], i});
    sort(order.begin(), order.end());
    vector<int> years, root{0};
    for (int i = 0; i < n; i++) root[0] = put(root[0], 1, n, i + 1, 0);
    for (auto& [value, i] : order) {
        years.push_back(value);
        root.push_back(put(root.back(), 1, n, i + 1, g[i]));
    }
    vector<pair<int, long long>> answers;
    for (int i = 0; i < q; i++) {
        int version = root[upper_bound(years.begin(), years.end(), year[i]) - years.begin()];
        long long best = readRange(version, 1, n, l[i], r[i]).best;
        if (best > NEG / 2) answers.push_back({1, best});  // viz: block
        else answers.push_back({0, 0});
    }
    return answers;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, q;
    cin >> n >> q;
    vector<int> g(n), y(n), l(q), r(q), year(q);
    for (int& e : g) cin >> e;
    for (int& e : y) cin >> e;
    for (int i = 0; i < q; i++) cin >> l[i] >> r[i] >> year[i];
    for (auto& [ok, best] : bestBlock(n, g, y, q, l, r, year)) {
        if (ok) cout << best << '\n';
        else cout << "NONE\n";
    }
    return 0;
}
