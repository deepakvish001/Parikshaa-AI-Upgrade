#include <bits/stdc++.h>
using namespace std;

static const long long FAR = 1000000000000000000LL;
static long long under_[1 << 18], over_[1 << 18];
static int size_;

static void put(long long* tree, int at, long long value) {
    int node = size_ + at;
    tree[node] = value;
    for (node >>= 1; node; node >>= 1) tree[node] = std::min(tree[2 * node], tree[2 * node + 1]);
}

static long long lowest(const long long* tree, int left, int right) {
    long long best = FAR;
    for (left += size_, right += size_; left < right; left >>= 1, right >>= 1) {
        if (left & 1) best = std::min(best, tree[left++]);
        if (right & 1) best = std::min(best, tree[--right]);
    }
    return best;
}

// a[0..n-1] are the waterholes in day order. Return the smallest total distance.
long long leastDriving(int n, int d, long long s, long long t, const vector<long long>& a) {
    vector<long long> run(n, 0), swapAt(n, FAR);
    for (int i = 1; i < n; i++) run[i] = run[i - 1] + llabs(a[i] - a[i - 1]);
    vector<pair<long long, int>> order(n);
    for (int i = 0; i < n; i++) order[i] = {a[i], i};
    sort(order.begin(), order.end());
    vector<long long> keys(n);
    vector<int> place(n);
    for (int k = 0; k < n; k++) {
        keys[k] = order[k].first;
        place[order[k].second] = k;
    }
    size_ = 1;
    while (size_ < n) size_ *= 2;
    for (int i = 0; i < 2 * size_; i++) under_[i] = over_[i] = FAR;
    for (int i = 0; i + 1 < n; i++) {
        int old = i - d - 1;
        if (old >= 0) {
            put(under_, place[old], FAR);
            put(over_, place[old], FAR);
        }
        long long x = a[i + 1];
        int cut = upper_bound(keys.begin(), keys.end(), x) - keys.begin();
        long long best = FAR;
        for (int j = std::max(0, i - d); j < i; j++)
            best = std::min(best, swapAt[j] - run[j + 1] + llabs(x - a[j]) + run[i]);
        best += 0 * cut;
        if (i < d) {
            long long first = std::min(llabs(a[0] - s) + llabs(x - t), llabs(a[0] - t) + llabs(x - s)) + run[i];
            best = std::min(best, first);
        }
        swapAt[i] = best;  // viz: swap
        long long base = best - run[i + 1];
        put(under_, place[i], base - a[i]);
        put(over_, place[i], base + a[i]);
    }
    long long total = FAR;
    if (n <= d) total = std::min(llabs(a[0] - s), llabs(a[0] - t)) + run[n - 1];
    for (int j = std::max(0, n - 1 - d); j + 1 < n; j++)
        total = std::min(total, swapAt[j] + run[n - 1] - run[j + 1]);
    return total;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, d;
    long long s, t;
    cin >> n >> d >> s >> t;
    vector<long long> a(n);
    for (auto& x : a) cin >> x;
    cout << leastDriving(n, d, s, t, a) << '\n';
    return 0;
}
