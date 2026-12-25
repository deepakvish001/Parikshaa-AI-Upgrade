#include <bits/stdc++.h>
using namespace std;

using Rope = long long;
const Rope INF = 1000000000000000LL;

// at[a][b]: cheapest extra cost; a: the gap before the part is taken, b: its last gap is taken
struct Part {
    Rope at[2][2];
};

Part glue(const Part& left, const Part& right) {
    Part both;
    for (int a = 0; a < 2; a++)
        for (int b = 0; b < 2; b++)
            both.at[a][b] = min(INF, min(left.at[a][0] + right.at[0][b], left.at[a][1] + right.at[1][b]));
    return both;
}

// depth[1..n]; changes holds the pairs (x, y). Return the answers in order.
vector<long long> ropeBills(int n, const vector<int>& depth, const vector<pair<int, int>>& changes) {
    vector<int> order(n), pairOf(n + 1);
    iota(order.begin(), order.end(), 1);
    sort(order.begin(), order.end(), [&](int i, int j) { return depth[i] < depth[j]; });
    int half = n / 2, size = 1;
    long long base = 0;
    vector<Rope> gap(half, INF);
    for (int i = 0; i < n; i++) {
        pairOf[order[i]] = i / 2;
        if (i % 2 == 1) base += depth[order[i]];
        if (i % 2 == 1 && i + 1 < n) gap[i / 2] = depth[order[i + 1]] - depth[order[i]];
    }
    while (size < half) size *= 2;
    vector<Part> tree(2 * size, Part{{{0, INF}, {INF, 0}}});
    for (int t = 0; t < half; t++) tree[size + t] = Part{{{0, gap[t]}, {0, gap[t]}}};
    for (int v = size - 1; v >= 1; v--) tree[v] = glue(tree[2 * v], tree[2 * v + 1]);
    vector<char> broken(half, 0);
    vector<long long> bills;
    for (auto [x, y] : changes) {
        int t = pairOf[x];
        if (pairOf[y] == t) {
            broken[t] ^= 1;
            tree[size + t].at[0][0] = broken[t] ? INF : 0;
        }
        Rope extra = 0, taken = INF;
        for (int s = 0; s < half; s++) {
            Rope closed = broken[s] ? taken : min(extra, taken), low = min(extra, taken);
            extra = closed;
            taken = min(INF, low + gap[s]);
        }
        bills.push_back(extra < INF ? base + extra : -1);  // viz: day
    }
    return bills;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, q;
    cin >> n >> q;
    vector<int> depth(n + 1, 0);
    for (int i = 1; i <= n; i++) cin >> depth[i];
    vector<pair<int, int>> changes(q);
    for (auto& [x, y] : changes) cin >> x >> y;
    for (long long bill : ropeBills(n, depth, changes)) cout << bill << '\n';
    return 0;
}
