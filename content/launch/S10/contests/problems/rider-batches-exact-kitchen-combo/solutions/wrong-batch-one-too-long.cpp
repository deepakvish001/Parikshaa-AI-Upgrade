#include <bits/stdc++.h>
using namespace std;

struct Tree {
    int size = 1;
    vector<long long> top, add;
    Tree(int n) {
        while (size < n) size *= 2;
        top.assign(2 * size, -(1LL << 60));
        add.assign(2 * size, 0);
    }
    void climb(int p) {
        for (p /= 2; p > 0; p /= 2) top[p] = max(top[2 * p], top[2 * p + 1]) + add[p];
    }
    void put(int j, long long value) {
        top[size + j] = value;
        climb(size + j);
    }
    void rangeAdd(int left, int right, long long v) {
        int l = left + size, r = right + size;
        int first = l, last = r - 1;
        for (; l < r; l /= 2, r /= 2) {
            if (l & 1) top[l] += v, add[l] += v, l++;
            if (r & 1) --r, top[r] += v, add[r] += v;
        }
        climb(first);
        climb(last);
    }
    long long rangeMax(int left, int right) {
        int l = left + size, r = right - 1 + size;
        long long a = top[l], b = top[r];
        while (l / 2 != r / 2) {
            if (!(l & 1)) a = max(a, top[l + 1]);
            if (r & 1) b = max(b, top[r - 1]);
            l /= 2;
            r /= 2;
            a += add[l];
            b += add[r];
        }
        long long res = max(a, b);
        for (l /= 2; l > 0; l /= 2) res += add[l];
        return res;
    }
};

// c holds the kitchens of the orders, from the first order. Return the profit.
long long bestProfit(int n, int k, int longest, long long bonus, long long fee, const vector<int>& c) {
    Tree tree(n);
    vector<vector<int>> seen(n + 1);
    vector<long long> best(n + 1, 0);
    for (int i = 1; i <= n; i++) {
        tree.put(i - 1, best[i - 1]);
        vector<int>& where = seen[c[i - 1]];
        where.push_back(i);
        int m = where.size();
        if (m >= k) tree.rangeAdd(m > k ? where[m - k - 1] : 0, where[m - k], bonus);
        if (m > k) tree.rangeAdd(m > k + 1 ? where[m - k - 2] : 0, where[m - k - 1], -bonus);
        best[i] = tree.rangeMax(max(0, i - longest - 1), i) - fee;  // viz: best
    }
    return best[n];
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, k, longest;
    long long bonus, fee;
    cin >> n >> k >> longest >> bonus >> fee;
    vector<int> c(n);
    for (int& v : c) cin >> v;
    cout << bestProfit(n, k, longest, bonus, fee, c) << '\n';
    return 0;
}
