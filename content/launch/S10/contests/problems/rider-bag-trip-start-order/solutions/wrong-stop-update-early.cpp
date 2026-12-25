#include <bits/stdc++.h>
using namespace std;

struct Block {
    int trips[11];
    int load[11];
};

// queries: {1, i, x} or {2, l, t}, with 1-based i and l. Return the answers of kind 2.
vector<int> tripStarts(int n, int cap, const vector<int>& w, const vector<array<int, 3>>& queries) {
    int size = 1;
    while (size < n) size *= 2;
    Block same;
    for (int e = 0; e <= 10; e++) same.trips[e] = 0, same.load[e] = e;
    vector<Block> tree(2 * size, same);
    auto leaf = [&](int p, int x) {
        for (int e = 0; e <= cap; e++) {
            bool fits = e + x <= cap;
            tree[p].trips[e] = fits ? 0 : 1;
            tree[p].load[e] = fits ? e + x : x;
        }
    };
    auto pull = [&](int p) {
        const Block& a = tree[2 * p];
        const Block& b = tree[2 * p + 1];
        for (int e = 0; e <= cap; e++) {
            tree[p].trips[e] = a.trips[e] + b.trips[a.load[e]];
            tree[p].load[e] = b.load[a.load[e]];
        }
    };
    for (int i = 0; i < n; i++) leaf(size + i, w[i]);
    for (int p = size - 1; p > 0; p--) pull(p);

    vector<int> out;
    for (auto [kind, a, b] : queries) {
        if (kind == 1) {
            int p = size + a - 1;
            leaf(p, b);
            for (p /= 2; p > 0; p /= 2) {
                int before = tree[p].trips[0] * 16 + tree[p].load[0];
                pull(p);
                if (before == tree[p].trips[0] * 16 + tree[p].load[0]) break;
            }
            continue;
        }
        int need = b - 1;
        if (need == 0) {
            out.push_back(a);
            continue;
        }
        int p = size + a - 1, load = 0, answer = -1;
        while (true) {
            while (p % 2 == 0) p /= 2;
            int here = tree[p].trips[load];  // viz: node
            if (here >= need) {
                while (p < size) {
                    p *= 2;
                    if (tree[p].trips[load] < need) {
                        need -= tree[p].trips[load];
                        load = tree[p].load[load];
                        p++;
                    }
                }
                answer = p - size + 1;
                break;
            }
            need -= here;
            load = tree[p].load[load];
            p++;
            if ((p & (p - 1)) == 0) break;
        }
        out.push_back(answer);
    }
    return out;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, cap, q;
    cin >> n >> cap >> q;
    vector<int> w(n);
    for (int& v : w) cin >> v;
    vector<array<int, 3>> queries(q);
    for (auto& c : queries) cin >> c[0] >> c[1] >> c[2];
    for (int v : tripStarts(n, cap, w, queries)) cout << v << '\n';
    return 0;
}
