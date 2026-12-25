#include <bits/stdc++.h>
using namespace std;

static int parentOf[30005];
static int root(int t) {
    while (parentOf[t] != t) t = parentOf[t] = parentOf[parentOf[t]];
    return t;
}
struct Node { int bit, left, right, code, lo, hi; };
struct Side {
    vector<pair<int, int>> huts;  // code, hut number
    vector<Node> nodes;           // children come before their parent
    int build(int lo, int hi) {
        int differ = huts[lo].first ^ huts[hi - 1].first;
        Node v{-1, 0, 0, huts[lo].first, lo, hi};
        if (differ) {
            v.bit = 31 - __builtin_clz(differ);
            int from = (huts[lo].first >> v.bit | 1) << v.bit;
            int cut = lower_bound(huts.begin() + lo, huts.begin() + hi, make_pair(from, -1)) - huts.begin();
            v.left = build(lo, cut);
            v.right = build(cut, hi);
        }
        nodes.push_back(v);
        return nodes.size() - 1;
    }
};
// Return the smallest total cost of valley to ridge cables that connect all huts.
long long xorCable(int p, int q, const vector<int>& x, const vector<int>& y) {
    Side sides[2];
    for (int i = 0; i < p; i++) sides[0].huts.push_back({x[i], i});
    for (int j = 0; j < q; j++) sides[1].huts.push_back({y[j], p + j});
    for (Side& s : sides) {
        sort(s.huts.begin(), s.huts.end());
        s.build(0, s.huts.size());
    }
    int n = p + q, groups = n;
    for (int t = 0; t < n; t++) parentOf[t] = t;
    vector<int> comp(n), best(n), mate(n);
    long long total = 0;
    for (int round = 0; round < 40 && groups > 1; round++) {
        for (int t = 0; t < n; t++) comp[t] = root(t), best[t] = INT_MAX, mate[t] = -1;
        for (int side = 0; side < 2; side++) {
            const Side& other = sides[1 - side];
            int count = other.nodes.size();
            vector<int> mark(count), first(count), second(count, -1);
            for (int v = 0; v < count; v++) {
                const Node& node = other.nodes[v];
                if (node.bit < 0) {
                    first[v] = other.huts[node.lo].second;
                    for (int k = node.lo; k < node.hi && second[v] < 0; k++)
                        if (comp[other.huts[k].second] != comp[first[v]]) second[v] = other.huts[k].second;
                    mark[v] = second[v] < 0 ? comp[first[v]] : -1;
                } else
                    mark[v] = mark[node.left];
            }
            int top = count - 1;
            for (auto [code, hut] : sides[side].huts) {
                int g = comp[hut], v = top;
                if (mark[top] == g) continue;
                while (other.nodes[v].bit >= 0) {
                    const Node& node = other.nodes[v];
                    int near = node.left, far = node.right;
                    if (code >> node.bit & 1) swap(near, far);
                    v = mark[near] == g ? far : near;
                }
                int cost = code ^ other.nodes[v].code;
                if (comp[first[v]] == g && second[v] < 0) continue;
                if (mate[g] < 0 || cost < best[g]) {
                    best[g] = cost;
                    mate[g] = comp[first[v]] != g ? first[v] : second[v];
                }
            }
        }
        for (int g = 0; g < n; g++)
            if (mate[g] >= 0) {
                int a = root(g), b = root(mate[g]);
                if (a != b) {
                    parentOf[a] = b;
                    total += best[g];  // viz: join
                    groups--;
                }
            }
    }
    return total;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int p, q;
    cin >> p >> q;
    vector<int> x(p), y(q);
    for (int& t : x) cin >> t;
    for (int& t : y) cin >> t;
    cout << xorCable(p, q, x, y) << '\n';
    return 0;
}
