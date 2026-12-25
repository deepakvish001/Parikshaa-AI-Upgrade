#include <bits/stdc++.h>
using namespace std;

struct Counter {
    vector<int> tree;
    int size;

    explicit Counter(int size) : tree(size + 1, 0), size(size) {}

    void clear() { fill(tree.begin(), tree.end(), 0); }

    void add(int at) {
        for (at++; at <= size; at += at & -at) tree[at]++;
    }

    int upTo(int at) const {
        int total = 0;
        for (at++; at > 0; at -= at & -at) total += tree[at];
        return total;
    }
};

// x[i] is the start position, v[i] the speed, L the track length. Return the second, or -1.
long long kthBeep(int n, int L, long long k, const vector<int>& x, const vector<int>& v) {
    int slow = *min_element(v.begin(), v.end()), fast = *max_element(v.begin(), v.end());
    if (slow == fast) return -1;
    vector<pair<int, int>> riders;
    for (int i = 0; i < n; i++) riders.push_back({v[i] - slow, x[i]});
    stable_sort(riders.begin(), riders.end(), [](const pair<int, int>& a, const pair<int, int>& b) { return a.first < b.first; });
    Counter counter(L);
    long long fixed = 0;
    for (int j = 0; j < n; j++) {
        fixed += j - counter.upTo(riders[j].second);
        counter.add(riders[j].second);
    }
    auto beeps = [&](long long t) {
        long long total = 0;
        for (int j = 0; j < n; j++) {
            for (int i = 0; i < j; i++) {
                long long gap = riders[j].second - riders[i].second;
                long long now = gap + (long long)(riders[j].first - riders[i].first) * t;
                long long after = now >= 0 ? now / L : -((-now + L - 1) / L);
                total += after + (gap < 0 ? 1 : 0);
            }
        }
        return total + fixed - fixed;
    };
    long long low = 0, high = k * L / (fast - slow) + 1;
    while (high - low > 1) {
        long long mid = (low + high) / 2;
        if (beeps(mid) >= k) {  // viz: probe
            high = mid;
        } else {
            low = mid;
        }
    }
    return high;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, L;
    long long k;
    cin >> n >> L >> k;
    vector<int> x(n), v(n);
    for (int& a : x) cin >> a;
    for (int& a : v) cin >> a;
    cout << kthBeep(n, L, k, x, v) << '\n';
    return 0;
}
