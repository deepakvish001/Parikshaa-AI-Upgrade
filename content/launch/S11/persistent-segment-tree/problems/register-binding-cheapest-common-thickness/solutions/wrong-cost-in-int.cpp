#include <bits/stdc++.h>
using namespace std;

struct Node {
    int l, r, num;
    long long total;
};
static Node T[900005];
static const int TOP = 1000000;
static int used = 1;

static int put(int old, int lo, int hi, int x) {
    int node = used++;
    T[node] = T[old];
    T[node].num++;
    T[node].total += x;
    if (lo < hi) {
        int mid = (lo + hi) / 2;
        if (x <= mid) T[node].l = put(T[old].l, lo, mid, x);
        else T[node].r = put(T[old].r, mid + 1, hi, x);
    }
    return node;
}
// a[0..n-1] are the pages; question i is l[i], r[i] (from 1), u[i], d[i]. Return {T, cost} for each.
vector<pair<int, long long>> bestThickness(int n, const vector<int>& a, int q, const vector<int>& l,
                                           const vector<int>& r, const vector<int>& u, const vector<int>& d) {
    used = 1;
    vector<int> root(n + 1, 0);
    for (int i = 0; i < n; i++) root[i + 1] = put(root[i], 1, TOP, a[i]);
    vector<pair<int, long long>> answers;
    for (int i = 0; i < q; i++) {
        int high = root[r[i]], low = root[l[i] - 1];
        long long size = r[i] - l[i] + 1, whole = T[high].total - T[low].total;
        long long k = (d[i] * size + u[i] + d[i] - 1) / (u[i] + d[i]);  // viz: rank
        long long count = 0, add = 0;
        int lo = 1, hi = TOP;
        while (lo < hi) {
            int mid = (lo + hi) / 2;
            int here = T[T[high].l].num - T[T[low].l].num;
            if (k <= here) {
                high = T[high].l, low = T[low].l, hi = mid;
            } else {
                k -= here;
                count += here;
                add += T[T[high].l].total - T[T[low].l].total;
                high = T[high].r, low = T[low].r, lo = mid + 1;
            }
        }
        long long same = T[high].num - T[low].num;
        count += same;
        add += same * lo;
        long long cost = u[i] * (lo * count - add) + d[i] * (whole - add - lo * (size - count));
        answers.push_back({lo, (int)cost});
    }
    return answers;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, q;
    cin >> n >> q;
    vector<int> a(n), l(q), r(q), u(q), d(q);
    for (int& e : a) cin >> e;
    for (int i = 0; i < q; i++) cin >> l[i] >> r[i] >> u[i] >> d[i];
    for (auto& [t, cost] : bestThickness(n, a, q, l, r, u, d)) cout << t << ' ' << cost << '\n';
    return 0;
}
