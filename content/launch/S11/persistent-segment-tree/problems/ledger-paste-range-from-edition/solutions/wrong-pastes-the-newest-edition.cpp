#include <bits/stdc++.h>
using namespace std;

struct Node {
    int l, r;
    long long total;
};
static Node T[2500005];
static int used = 1;

static int make(int l, int r) {
    T[used] = {l, r, T[l].total + T[r].total};
    return used++;
}

static int leaf(long long w) {
    T[used] = {0, 0, w};
    return used++;
}

static int build(const vector<int>& a, int lo, int hi) {
    if (lo == hi) return leaf(a[lo - 1]);
    int mid = (lo + hi) / 2;
    int l = build(a, lo, mid);
    int r = build(a, mid + 1, hi);
    return make(l, r);
}

static int put(int old, int lo, int hi, int pos, int w) {
    if (lo == hi) return leaf(w);
    int mid = (lo + hi) / 2;
    if (pos <= mid) return make(put(T[old].l, lo, mid, pos, w), T[old].r);
    return make(T[old].l, put(T[old].r, mid + 1, hi, pos, w));
}

static int paste(int base, int source, int lo, int hi, int first, int last) {
    if (last < lo || hi < first) return base;
    if (first <= lo && hi <= last) return source;
    int mid = (lo + hi) / 2;
    int l = paste(T[base].l, T[source].l, lo, mid, first, last);
    int r = paste(T[base].r, T[source].r, mid + 1, hi, first, last);
    return make(l, r);
}

static long long readSum(int node, int lo, int hi, int first, int last) {
    if (last < lo || hi < first) return 0;
    if (first <= lo && hi <= last) return T[node].total;
    int mid = (lo + hi) / 2;
    return readSum(T[node].l, lo, mid, first, last) + readSum(T[node].r, mid + 1, hi, first, last);
}
// a[0..n-1] is edition 0. Order i is t[i], v[i], x[i], y[i], z[i]. Return the totals of kind 3.
vector<long long> ledgerSums(int n, const vector<int>& a, int q, const vector<int>& t, const vector<int>& v,
                             const vector<int>& x, const vector<int>& y, const vector<int>& z) {
    used = 1;
    vector<int> root{build(a, 1, n)};
    vector<long long> answers;
    for (int i = 0; i < q; i++) {
        int base = root[v[i]];
        if (t[i] == 1) {
            root.push_back(put(base, 1, n, x[i], y[i]));
        } else if (t[i] == 2) {
            root.push_back(paste(base, root.back(), 1, n, y[i], z[i]));
        } else {
            answers.push_back(readSum(base, 1, n, x[i], y[i]));  // viz: report
        }
    }
    return answers;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, q;
    cin >> n >> q;
    vector<int> a(n), t(q), v(q), x(q), y(q), z(q);
    for (int& e : a) cin >> e;
    for (int i = 0; i < q; i++) {
        cin >> t[i] >> v[i] >> x[i] >> y[i];
        if (t[i] == 2) cin >> z[i];
    }
    for (long long s : ledgerSums(n, a, q, t, v, x, y, z)) cout << s << '\n';
    return 0;
}
