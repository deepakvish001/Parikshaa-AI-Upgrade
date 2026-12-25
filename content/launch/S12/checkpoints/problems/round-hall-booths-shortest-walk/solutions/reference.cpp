#include <bits/stdc++.h>
using namespace std;

struct Node {
    long long total, pre, suf, most, lpre, lsuf, least;
};

Node leafOf(long long v) {
    long long hi = max(v, 0LL), lo = min(v, 0LL);
    return {v, hi, hi, hi, lo, lo, lo};
}

Node join2(const Node& l, const Node& r) {
    return {l.total + r.total, max(l.pre, l.total + r.pre), max(r.suf, r.total + l.suf), max({l.most, r.most, l.suf + r.pre}),
            min(l.lpre, l.total + r.lpre), min(r.lsuf, r.total + l.lsuf), min({l.least, r.least, l.lsuf + r.lpre})};
}

// a is the list of queues (index 0 is booth 1), changes holds pairs {j, x}. Return the q answers.
vector<long long> shortestWalks(int n, long long c, const vector<long long>& a, const vector<pair<int, long long>>& changes) {
    int size = 1;
    while (size < n) size *= 2;
    vector<Node> tree(2 * size, leafOf(0));
    for (int i = 0; i < n; i++) tree[size + i] = leafOf(a[i] - c);
    for (int i = size - 1; i > 0; i--) tree[i] = join2(tree[2 * i], tree[2 * i + 1]);
    vector<long long> answers;
    for (auto [j, x] : changes) {
        int i = size + j - 1;
        tree[i] = leafOf(x - c);  // viz: set
        for (i /= 2; i > 0; i /= 2) tree[i] = join2(tree[2 * i], tree[2 * i + 1]);
        if (tree[1].total > 0) {
            answers.push_back(-1);  // viz: full
        } else {
            long long block = max(tree[1].most, tree[1].total - tree[1].least);
            answers.push_back((block + c - 1) / c);  // viz: answer
        }
    }
    return answers;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, q;
    long long c;
    cin >> n >> q >> c;
    vector<long long> a(n);
    for (auto& v : a) cin >> v;
    vector<pair<int, long long>> changes(q);
    for (auto& [j, x] : changes) cin >> j >> x;
    for (long long v : shortestWalks(n, c, a, changes)) cout << v << '\n';
    return 0;
}
