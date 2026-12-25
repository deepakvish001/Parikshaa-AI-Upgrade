#include <bits/stdc++.h>
using namespace std;

struct Node {
    int l, r, full;
};
static Node T[2000005];
static int used = 1;

static int put(int old, int lo, int hi, int pos, int value) {
    int node = used++;
    T[node] = T[old];
    if (lo == hi) {
        T[node].full = value;
        return node;
    }
    int mid = lo + (hi - lo) / 2;
    if (pos <= mid) T[node].l = put(T[old].l, lo, mid, pos, value);
    else T[node].r = put(T[old].r, mid + 1, hi, pos, value);
    T[node].full = T[T[node].l].full + T[T[node].r].full;
    return node;
}

static int firstEmpty(int node, int n, int start) {
    int lo = 1, hi = n, spare = -1, slo = 0, shi = 0;
    while (lo < hi) {
        int mid = lo + (hi - lo) / 2;
        if (start <= mid) {
            if (T[T[node].r].full < hi - mid) spare = T[node].r, slo = mid + 1, shi = hi;
            node = T[node].l, hi = mid;
        } else {
            node = T[node].r, lo = mid + 1;
        }
    }
    if (T[node].full == 0) return lo;
    if (spare < 0) return -1;
    node = spare, lo = slo, hi = shi;
    while (lo < hi) {
        int mid = lo + (hi - lo) / 2;
        if (T[T[node].l].full < mid - lo + 1) node = T[node].l, hi = mid;
        else node = T[node].r, lo = mid + 1;
    }
    return lo;
}
// order i (0-based) is (t[i], v[i], p[i]). Return the answers of the orders with t = 1.
vector<int> freeBoxes(int n, int q, const vector<int>& t, const vector<int>& v, const vector<int>& p) {
    used = 1;
    vector<int> root{0}, answers;
    for (int i = 0; i < q; i++) {
        int base = root.back(), box = p[i], value = 0;
        if (t[i] == 1) {
            box = firstEmpty(base, n, p[i]), value = 1;
            answers.push_back(box);  // viz: order
        }
        root.push_back(box > 0 ? put(base, 1, n, box, value) : base);
    }
    return answers;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, q;
    cin >> n >> q;
    vector<int> t(q), v(q), p(q);
    for (int i = 0; i < q; i++) cin >> t[i] >> v[i] >> p[i];
    for (int x : freeBoxes(n, q, t, v, p)) cout << x << '\n';
    return 0;
}
