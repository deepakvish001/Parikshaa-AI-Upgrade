#include <bits/stdc++.h>
using namespace std;

struct Tree {
    int size = 1;
    vector<long long> total, low, high;
    void change(int i, long long x) {
        int v = size + i;
        total[v] += x;
        low[v] -= x;
        high[v] += x;
        for (v >>= 1; v; v >>= 1) {
            int a = 2 * v, b = a + 1;
            total[v] = total[a] + total[b];
            low[v] = min(low[a], low[b] - total[a]);
            high[v] = max(high[b], high[a] + total[b]);
        }
    }
    long long room(int i) {
        int v = size + i;
        long long bestLow = low[v], bestHigh = high[v] - total[v];
        long long after = total[v], before = 0;
        for (; v > 1; v >>= 1) {
            int side = v ^ 1;
            if (v & 1) {
                bestHigh = max(bestHigh, high[side] + before);
                before += total[side];
            } else {
                bestLow = min(bestLow, low[side] - after);
                after += total[side];
            }
        }
        long long ownLow = low[size + i], ownHigh = high[size + i] - total[size + i];
        return min(bestLow - ownHigh, ownLow - bestHigh);
    }
};

// events holds {1, model, x} or {2, k, 0}, all counted from 1. Return the promised numbers in order.
vector<long long> promisedBeads(const vector<long long>& stock, const vector<int>& left, const vector<int>& right,
                                const vector<array<long long, 3>>& events) {
    int n = left.size();
    vector<long long> pre(stock.size() + 1, 0);
    for (size_t j = 0; j < stock.size(); j++) pre[j + 1] = pre[j] + stock[j];
    Tree tree;
    while (tree.size < n) tree.size *= 2;
    int size = tree.size;
    const long long INF = 1000000000000000LL;
    tree.total.assign(2 * size, 0);
    tree.low.assign(2 * size, INF);
    tree.high.assign(2 * size, -INF);
    for (int i = 0; i < n; i++) {
        tree.low[size + i] = pre[right[i]];
        tree.high[size + i] = pre[left[i] - 1];
    }
    for (int v = size - 1; v; v--) {
        tree.low[v] = min(tree.low[2 * v], tree.low[2 * v + 1]);
        tree.high[v] = max(tree.high[2 * v], tree.high[2 * v + 1]);
    }
    vector<long long> got(events.size() + 1, 0), answer;
    for (size_t e = 1; e <= events.size(); e++) {
        long long kind = events[e - 1][0], i = events[e - 1][1], x = events[e - 1][2];
        if (kind == 1) {
            got[e] = min(x, tree.room(i - 1));  // viz: ask
            tree.change(i - 1, got[e]);
            answer.push_back(got[e]);
        } else {
            tree.change(events[i - 1][1] - 1, -got[i]);  // viz: cancel
        }
    }
    return answer;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int m, n, q;
    cin >> m >> n >> q;
    vector<long long> stock(m);
    for (auto& s : stock) cin >> s;
    vector<int> left(n), right(n);
    for (int i = 0; i < n; i++) cin >> left[i] >> right[i];
    vector<array<long long, 3>> events(q);
    for (auto& e : events) {
        cin >> e[0] >> e[1];
        e[2] = 0;
        if (e[0] == 1) cin >> e[2];
    }
    for (long long x : promisedBeads(stock, left, right, events)) cout << x << '\n';
    return 0;
}
