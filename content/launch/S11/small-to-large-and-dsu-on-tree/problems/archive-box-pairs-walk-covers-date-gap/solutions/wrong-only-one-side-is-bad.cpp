#include <bits/stdc++.h>
using namespace std;

// parent and year are 1-indexed; parent[1] is 0. Return the counts for racks 1..n.
vector<long long> farEnoughPairs(int n, const vector<int>& parent, const vector<int>& year) {
    vector<int> depth(n + 1, 0), size(n + 1, 1), heavy(n + 1, 0), first_child(n + 1, 0), sibling(n + 1, 0);
    vector<int> start(n + 1, 0), freeAt(n + 1, 0), order(n);
    for (int v = 2; v <= n; v++) depth[v] = depth[parent[v]] + 1;
    for (int v = n; v > 1; v--) {
        int p = parent[v];
        size[p] += size[v];
        sibling[v] = first_child[p];
        first_child[p] = v;
        if (!heavy[p] || size[v] > size[heavy[p]]) heavy[p] = v;
    }
    for (int v = 1; v <= n; v++) {
        int p = parent[v];
        if (v > 1) {
            if (heavy[p] == v) start[v] = start[p] + 1;
            else { start[v] = freeAt[p]; freeAt[p] += size[v]; }
        }
        freeAt[v] = start[v] + 1 + (heavy[v] ? size[heavy[v]] : 0);
        order[start[v]] = v;
    }
    int shift = n, limit = 2 * n + 100000;
    vector<int> low(limit + 1, 0), high(limit + 1, 0);
    auto change = [&](vector<int>& tree, int key, int step) {
        for (; key <= limit; key += key & -key) tree[key] += step;
    };
    auto belowOrAt = [&](const vector<int>& tree, int key) {
        int total = 0;
        for (; key > 0; key &= key - 1) total += tree[key];
        return total;
    };
    auto put = [&](int x, int step) {
        change(low, year[x] - depth[x] + shift, step);
        change(high, year[x] + depth[x] + shift, step);
    };
    int held = 0;
    auto good = [&](int b, int turn) {
        int over = held - belowOrAt(low, year[b] + depth[b] - 2 * turn + shift);
        int under = belowOrAt(high, year[b] - depth[b] + 2 * turn - 1 + shift);
        return held - over + 0 * under;
    };
    vector<long long> answer(n + 1, 0);
    for (int first = n - 1; first >= 0; first--) {
        int head = order[first];
        if (head > 1 && heavy[parent[head]] == head) continue;
        int last = first;
        while (heavy[order[last]]) last++;
        held = 0;
        for (int at = last; at >= first; at--) {
            int v = order[at], turn = depth[v];
            answer[v] += good(v, turn);
            put(v, 1);
            held++;
            for (int c = first_child[v]; c; c = sibling[c]) {
                if (c == heavy[v]) continue;
                for (int k = start[c]; k < start[c] + size[c]; k++) answer[v] += good(order[k], turn);  // viz: ask
                for (int k = start[c]; k < start[c] + size[c]; k++) put(order[k], 1);
                held += size[c];
            }
        }
        for (int k = first; k < first + size[head]; k++) put(order[k], -1);  // viz: clear
    }
    for (int v = n; v > 1; v--) answer[parent[v]] += answer[v];
    return vector<long long>(answer.begin() + 1, answer.end());
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<int> parent(n + 1, 0), year(n + 1);
    for (int i = 2; i <= n; i++) cin >> parent[i];
    for (int i = 1; i <= n; i++) cin >> year[i];
    vector<long long> answer = farEnoughPairs(n, parent, year);
    for (int i = 0; i < n; i++) cout << answer[i] << (i + 1 < n ? ' ' : '\n');
    return 0;
}
