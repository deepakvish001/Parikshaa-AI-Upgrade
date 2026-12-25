#include <bits/stdc++.h>
using namespace std;

const long long LOW = -1000000000000000000LL;

struct Node {
    // best[first off][last off][count]
    long long best[2][2][4];
};

Node leaf(long long x) {
    Node t;
    for (auto& a : t.best)
        for (auto& b : a)
            for (auto& v : b) v = LOW;
    t.best[0][0][0] = 0;
    t.best[1][1][1] = x;
    return t;
}

Node join(const Node& left, const Node& right) {
    Node res = leaf(LOW);
    res.best[0][0][0] = LOW;
    res.best[1][1][1] = LOW;
    for (int a = 0; a < 2; a++)
        for (int b = 0; b < 2; b++)
            for (int c = 0; c < 2; c++) {
                if (b && c) continue;
                for (int d = 0; d < 2; d++)
                    for (int i = 0; i < 4; i++)
                        for (int j = 0; i + j < 4; j++)
                            res.best[a][d][i + j] = max(res.best[a][d][i + j], left.best[a][b][i] + right.best[c][d][j]);
            }
    return res;
}

// events[j] = {1, i, x, 0} load of feeder i becomes x, {2, l, r, k} question.
vector<long long> bestRelief(const vector<int>& load, const vector<array<int, 4>>& events) {
    int n = load.size(), size = 1;
    while (size < n) size *= 2;
    vector<Node> tree(2 * size, leaf(0));
    for (int i = 0; i < n; i++) tree[size + i] = leaf(load[i]);
    for (int node = size - 1; node > 0; node--) tree[node] = join(tree[2 * node], tree[2 * node + 1]);
    vector<long long> answers;
    for (const auto& e : events) {
        int a = e[1], b = e[2], k = e[3];
        if (e[0] == 1) {
            int node = size + a - 1;
            tree[node] = leaf(b);
            for (node /= 2; node > 0; node /= 2) tree[node] = join(tree[2 * node], tree[2 * node + 1]);
            continue;
        }
        vector<int> first, last;
        for (int lo = a - 1 + size, hi = b + size; lo < hi; lo /= 2, hi /= 2) {
            if (lo & 1) first.push_back(lo++);
            if (hi & 1) last.push_back(--hi);
        }
        first.insert(first.end(), last.rbegin(), last.rend());
        long long open[2][4] = {{0, LOW, LOW, LOW}, {LOW, LOW, LOW, LOW}};
        for (int node : first) {
            long long next[2][4] = {{LOW, LOW, LOW, LOW}, {LOW, LOW, LOW, LOW}};
            for (int p = 0; p < 2; p++)
                for (int c = 0; c < 2; c++) {
                    if (p && c) continue;
                    for (int d = 0; d < 2; d++)
                        for (int i = 0; i <= k; i++)
                            for (int j = 0; i + j <= k; j++)
                                next[d][i + j] = max(next[d][i + j], open[p][i] + tree[node].best[c][d][j]);
                }
            memcpy(open, next, sizeof open);  // viz: block
        }
        long long best = max(open[0][k], open[1][k]);
        int small = best >= 0 ? best : -1;
        answers.push_back(small);
    }
    return answers;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, q;
    cin >> n >> q;
    vector<int> load(n);
    for (int& x : load) cin >> x;
    vector<array<int, 4>> events(q);
    for (auto& e : events) cin >> e[0] >> e[1] >> e[2] >> e[3];
    for (long long x : bestRelief(load, events)) cout << x << '\n';
    return 0;
}
