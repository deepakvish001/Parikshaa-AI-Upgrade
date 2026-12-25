#include <bits/stdc++.h>
using namespace std;

struct Tree {
    int size = 1;
    vector<long long> top, lazy;

    explicit Tree(int n) {
        while (size < n) size *= 2;
        top.assign(2 * size, -1000000000000000000LL);
        lazy.assign(2 * size, 0);
    }

    void add(int node, int lo, int hi, int l, int r, long long v) {
        if (r < lo || hi < l) return;
        if (l <= lo && hi <= r) {
            top[node] += v;
            lazy[node] += v;
            return;
        }
        int mid = (lo + hi) / 2;
        add(2 * node, lo, mid, l, r, v);
        add(2 * node + 1, mid + 1, hi, l, r, v);
        top[node] = max(top[2 * node], top[2 * node + 1]) + lazy[node];
    }

    void put(int at, long long value) {
        int node = size + at;
        for (int up = node >> 1; up > 0; up >>= 1) value -= lazy[up];
        top[node] = value;
        for (node >>= 1; node > 0; node >>= 1) top[node] = max(top[2 * node], top[2 * node + 1]) + lazy[node];
    }

    long long largest(int node, int lo, int hi, int l, int r) {
        if (r < lo || hi < l) return -2000000000000000000LL;
        if (l <= lo && hi <= r) return top[node];
        int mid = (lo + hi) / 2;
        return max(largest(2 * node, lo, mid, l, r), largest(2 * node + 1, mid + 1, hi, l, r)) + lazy[node];
    }
};

long long bestScore(const vector<int>& flight, int K, long long F) {
    int n = flight.size();
    Tree tree(n + 1);
    vector<int> last(n + 1, 0), before(n + 1, 0);
    vector<long long> dp(n + 1, 0);
    for (int i = 1; i <= n; i++) {
        int c = flight[i - 1];
        tree.put(i - 1, dp[i - 1]);
        int p = last[c], pp = before[c];
        tree.add(1, 0, tree.size - 1, p, i - 1, 1);
        if (p) tree.add(1, 0, tree.size - 1, pp, p - 1, -1);
        before[c] = p;
        last[c] = i;
        dp[i] = tree.largest(1, 0, tree.size - 1, max(0, i - K), i - 1) - F;  // viz: bag
    }
    return dp[n];
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, K;
    long long F;
    cin >> n >> K >> F;
    vector<int> flight(n);
    for (int& x : flight) cin >> x;
    cout << bestScore(flight, K, F) << '\n';
    return 0;
}
