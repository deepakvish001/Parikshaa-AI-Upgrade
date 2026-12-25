#include <bits/stdc++.h>
using namespace std;

const int NONE = 1000000000;
int FULL;

struct Node {
    int len, best, np, ns;
    int pm[21], pl[21], sm[21], sl[21];
};

Node leaf(int x) {
    Node t;
    t.len = 1;
    t.best = x == FULL ? 1 : NONE;
    t.np = t.ns = x ? 1 : 0;
    t.pm[0] = t.sm[0] = x;
    t.pl[0] = t.sl[0] = 1;
    return t;
}

void chain(int* mask, int* len, int& k, const int* farMask, const int* farLen, int farK, int shift) {
    int have = k ? mask[k - 1] : 0;
    for (int i = 0; i < farK; i++)
        if ((have | farMask[i]) != have) {
            have |= farMask[i];
            mask[k] = have;
            len[k++] = shift + farLen[i];
        }
}

Node join(const Node& a, const Node& b) {
    Node res;
    res.len = a.len + b.len;
    res.best = min(a.best, b.best);
    if (a.ns && b.np) {
        int j = b.np - 1, most = b.pm[j];
        for (int i = 0; i < a.ns; i++) {
            if ((a.sm[i] | most) != FULL) continue;
            while (j && (a.sm[i] | b.pm[j - 1]) == FULL) j--;
            res.best = min(res.best, a.sl[i] + b.pl[j]);
        }
    }
    res.np = a.np;
    copy(a.pm, a.pm + a.np, res.pm);
    copy(a.pl, a.pl + a.np, res.pl);
    chain(res.pm, res.pl, res.np, b.pm, b.pl, b.np, a.len);
    res.ns = b.ns;
    copy(b.sm, b.sm + b.ns, res.sm);
    copy(b.sl, b.sl + b.ns, res.sl);
    chain(res.sm, res.sl, res.ns, a.sm, a.sl, a.ns, b.len);
    return res;
}

// events[j] = {1, i, x} box of pole i becomes x, {2, l, r} question.
vector<int> shortestKits(int b, const vector<int>& kit, const vector<array<int, 3>>& events) {
    FULL = (1 << b) - 1;
    int n = kit.size(), size = 1;
    while (size < n) size *= 2;
    vector<Node> tree(2 * size, leaf(0));
    for (int i = 0; i < n; i++) tree[size + i] = leaf(kit[i]);
    for (int node = size - 1; node > 0; node--) tree[node] = join(tree[2 * node], tree[2 * node + 1]);
    vector<int> answers;
    for (const auto& e : events) {
        if (e[0] == 1) {
            int node = size + e[1] - 1;
            tree[node] = leaf(e[2]);
            for (node /= 2; node > 0; node /= 2) tree[node] = join(tree[2 * node], tree[2 * node + 1]);
            continue;
        }
        vector<int> first, last;
        for (int lo = e[1] - 1 + size, hi = e[2] + size; lo < hi; lo /= 2, hi /= 2) {
            if (lo & 1) first.push_back(lo++);
            if (hi & 1) last.push_back(--hi);
        }
        first.insert(first.end(), last.rbegin(), last.rend());
        Node total = leaf(0);
        total.len = 0;
        total.best = NONE;
        for (int node : first) {
            total = join(total, tree[node]);  // viz: block
        }
        answers.push_back(total.best < NONE ? total.best : -1);
    }
    return answers;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, q, b;
    cin >> n >> q >> b;
    vector<int> kit(n);
    for (int& x : kit) cin >> x;
    vector<array<int, 3>> events(q);
    for (auto& e : events) cin >> e[0] >> e[1] >> e[2];
    for (int x : shortestKits(b, kit, events)) cout << x << '\n';
    return 0;
}
