#include <bits/stdc++.h>
using namespace std;

// tunnels: {u, v, w}, questions: {c, k}. Return the answers.
vector<int> kthHardest(int n, vector<array<int, 3>> tunnels, const vector<pair<int, int>>& questions) {
    vector<int> values;
    for (auto& t : tunnels) values.push_back(t[2]);
    sort(values.begin(), values.end());
    values.erase(unique(values.begin(), values.end()), values.end());
    int levels = 0;
    while (1 << levels < (int)values.size()) levels++;
    mt19937_64 dice(chrono::steady_clock::now().time_since_epoch().count());
    vector<unsigned long long> printOf(values.size());
    for (size_t i = 0; i < values.size(); i++) printOf[i] = values[i];
    // node 0 is the empty tree; mark is the sum of the fingerprints of all numbers below a node
    struct Node {
        int left = 0, right = 0, many = 0;
        unsigned long long mark = 0;
    };
    vector<Node> tree(1);
    auto insert = [&](int root, int spot) {
        int first = tree.size();
        for (int bit = levels; bit >= 0; bit--) {
            Node now = tree[root];
            now.many++;
            now.mark += printOf[spot];
            int below = tree.size() + 1;
            if (bit > 0) {
                if (spot >> (bit - 1) & 1) {
                    root = now.right;
                    now.right = below;
                } else {
                    root = now.left;
                    now.left = below;
                }
            }
            tree.push_back(now);
        }
        return first;
    };
    auto better = [&](int a, int b) {
        if (b < 0) return true;
        if (tree[a].mark == tree[b].mark) return false;
        for (int s = 0; s < levels; s++) {
            int c = tree[a].right, d = tree[b].right;
            if (tree[c].mark == tree[d].mark) {
                a = tree[a].left;
                b = tree[b].left;
            } else {
                a = c;
                b = d;
            }
        }
        return tree[a].many < tree[b].many;
    };
    // best[0]: the dynamite is still there; best[1]: at most one tunnel is blasted
    vector<int> best[2] = {vector<int>(n + 1, -1), vector<int>(n + 1, -1)};
    best[0][1] = best[1][1] = 0;
    sort(tunnels.begin(), tunnels.end());
    for (auto [u, v, w] : tunnels) {
        if (best[0][u] >= 0) {
            int spot = lower_bound(values.begin(), values.end(), w) - values.begin();  // viz: tunnel
            if (better(best[0][u], best[1][v])) best[1][v] = best[0][u];
            for (auto& b : best) {
                size_t before = tree.size();
                int now = insert(b[u], spot);
                if (better(now, b[v])) b[v] = now;
                else tree.resize(before);
            }
        }
    }
    vector<int> answers;
    for (auto [c, k] : questions) {
        int at = best[1][c], spot = 0;
        if (at < 0 || tree[at].many < k) {
            answers.push_back(at < 0 ? -1 : 0);
            continue;
        }
        for (int s = 0; s < levels; s++) {
            int hard = tree[tree[at].right].many;
            if (k <= hard) {
                at = tree[at].right;
                spot = 2 * spot + 1;
            } else {
                k -= hard;
                at = tree[at].left;
                spot = 2 * spot;
            }
        }
        answers.push_back(values[spot]);
    }
    return answers;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m, q;
    cin >> n >> m >> q;
    vector<array<int, 3>> tunnels(m);
    for (auto& t : tunnels) cin >> t[0] >> t[1] >> t[2];
    vector<pair<int, int>> questions(q);
    for (auto& x : questions) cin >> x.first >> x.second;
    for (int x : kthHardest(n, tunnels, questions)) cout << x << '\n';
    return 0;
}
