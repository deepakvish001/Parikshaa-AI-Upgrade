#include <bits/stdc++.h>
using namespace std;

typedef array<long long, 16> Block;

static Block columnBlock(int p, int s, int w, int g, int h) {
    long long cost[4];
    for (int a = 0; a < 4; a++) {
        int x = a & 1, y = a >> 1;
        cost[a] = x == 0 ? max(p, 0) : max(-p, 0);
        cost[a] += y == 0 ? max(s, 0) : max(-s, 0);
        if (x != y) cost[a] += w;
    }
    long long ring[4] = {0, g, h, g + h};
    Block out;
    for (int a = 0; a < 4; a++)
        for (int b = 0; b < 4; b++) out[a * 4 + b] = cost[a] + ring[a ^ b];
    return out;
}

static Block joinBlocks(const Block& a, const Block& b) {
    Block out;
    for (int i = 0; i < 4; i++)
        for (int j = 0; j < 4; j++) {
            long long best = a[i * 4] + b[j];
            for (int m = 1; m < 4; m++) best = min(best, a[i * 4 + m] + b[m * 4 + j]);
            out[i * 4 + j] = best;
        }
    return out;
}
// columns[i] = {p, s, w, g, h}; changes[j] = {i, p, s, w, g, h}, i is 1-based.
vector<long long> bestDeliveries(const vector<array<int, 5>>& columns, const vector<array<int, 6>>& changes) {
    int n = columns.size(), size = 1;
    while (size < n) size *= 2;
    Block none;
    for (int a = 0; a < 16; a++) none[a] = a % 5 == 0 ? 0 : 1000000000000000LL;
    vector<Block> tree(2 * size, none);
    for (int i = 0; i < n; i++) {
        const auto& c = columns[i];
        tree[size + i] = columnBlock(c[0], c[1], c[2], c[3], c[4]);  // viz: leaf
    }
    for (int node = size - 1; node > 0; node--) tree[node] = joinBlocks(tree[2 * node], tree[2 * node + 1]);
    vector<long long> answers;
    for (const auto& c : changes) {
        int node = size + c[0] - 1;
        tree[node] = columnBlock(c[1], c[2], c[3], c[4], c[5]);
        for (node /= 2; node > 0; node /= 2) tree[node] = joinBlocks(tree[2 * node], tree[2 * node + 1]);
        const Block& root = tree[1];
        answers.push_back(min({root[0], root[5], root[10], root[15]}));  // viz: answer
    }
    return answers;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, q;
    cin >> n >> q;
    vector<array<int, 5>> columns(n);
    for (auto& c : columns)
        for (int& x : c) cin >> x;
    vector<array<int, 6>> changes(q);
    for (auto& c : changes)
        for (int& x : c) cin >> x;
    for (long long answer : bestDeliveries(columns, changes)) cout << answer << '\n';
    return 0;
}
