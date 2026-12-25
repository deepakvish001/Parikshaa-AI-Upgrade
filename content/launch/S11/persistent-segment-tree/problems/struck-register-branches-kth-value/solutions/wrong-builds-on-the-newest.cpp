#include <bits/stdc++.h>
using namespace std;

struct Node {
    int l, r, num;
};
static Node T[1000005];
static int used = 1;
static const int TOP = 1000000000, LOG = 15;

static int add(int old, int lo, int hi, int value) {
    int node = used++;
    T[node] = T[old];
    T[node].num++;
    if (lo < hi) {
        int mid = lo + (hi - lo) / 2;
        if (value <= mid) T[node].l = add(T[old].l, lo, mid, value);
        else T[node].r = add(T[old].r, mid + 1, hi, value);
    }
    return node;
}
// order o: kind t[o], edition v[o], other numbers x[o], y[o], z[o]. Return the answers of kind 3.
vector<int> registerKth(int q, const vector<int>& t, const vector<int>& v, const vector<int>& x, const vector<int>& y,
                        const vector<int>& z) {
    used = 1;
    vector<array<int, LOG>> up(1);
    up[0].fill(0);
    vector<int> depth{0}, root{0}, last{0}, answers;
    auto ancestor = [&](int node, int level) {
        int steps = depth[node] - level;
        for (int bit = 0; bit < LOG; bit++)
            if (steps >> bit & 1) node = up[node][bit];
        return node;
    };
    for (int o = 0; o < q; o++) {
        int here = last.back();
        if (t[o] == 1) {
            array<int, LOG> jump;
            jump[0] = here;
            for (int bit = 1; bit < LOG; bit++) jump[bit] = up[jump[bit - 1]][bit - 1];
            up.push_back(jump);
            depth.push_back(depth[here] + 1);
            root.push_back(add(root[here], 1, TOP, x[o]));
            last.push_back(depth.size() - 1);
        } else if (t[o] == 2) {
            last.push_back(ancestor(here, depth[here] - x[o]));
        } else {
            int high = root[ancestor(here, y[o])];
            int low = root[ancestor(here, x[o] - 1)];
            int k = z[o], lo = 1, hi = TOP;
            while (lo < hi) {
                int mid = lo + (hi - lo) / 2;
                int count = T[T[high].l].num - T[T[low].l].num;
                if (k <= count) {
                    high = T[high].l, low = T[low].l, hi = mid;
                } else {
                    k -= count;
                    high = T[high].r, low = T[low].r, lo = mid + 1;
                }
            }
            answers.push_back(lo);  // viz: report
        }
    }
    return answers;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int q;
    cin >> q;
    vector<int> t(q), v(q), x(q), y(q), z(q);
    for (int o = 0; o < q; o++) {
        cin >> t[o] >> v[o] >> x[o];
        if (t[o] == 3) cin >> y[o] >> z[o];
    }
    for (int value : registerKth(q, t, v, x, y, z)) cout << value << '\n';
    return 0;
}
