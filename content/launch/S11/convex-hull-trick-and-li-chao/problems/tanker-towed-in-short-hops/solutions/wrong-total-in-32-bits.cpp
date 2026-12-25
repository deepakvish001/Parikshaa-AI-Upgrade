#include <bits/stdc++.h>
using namespace std;

struct Tree {
    const vector<long long>& xs;
    vector<long long> ms, bs;
    vector<tuple<int, long long, long long>> log;
    Tree(const vector<long long>& points) : xs(points), ms(4 * points.size(), 0), bs(4 * points.size(), 1000000000000000000LL) {}
    void insert(long long m, long long b) {
        int node = 1, lo = 0, hi = (int)xs.size() - 1;
        while (true) {
            int mid = (lo + hi) / 2;
            if (m * xs[mid] + b < ms[node] * xs[mid] + bs[node]) {
                log.emplace_back(node, ms[node], bs[node]);
                swap(m, ms[node]);
                swap(b, bs[node]);
            }
            if (lo == hi) return;
            if (m * xs[lo] + b < ms[node] * xs[lo] + bs[node]) {
                node = 2 * node;
                hi = mid;
            } else {
                node = 2 * node + 1;
                lo = mid + 1;
            }
        }
    }
    void undo(size_t length) {
        while (log.size() > length) {
            auto [node, m, b] = log.back();
            log.pop_back();
            ms[node] = m;
            bs[node] = b;
        }
    }
    long long ask(int at) const {
        long long x = xs[at], best = 1000000000000000000LL;
        int node = 1, lo = 0, hi = (int)xs.size() - 1;
        while (true) {
            best = min(best, ms[node] * x + bs[node]);
            if (lo == hi) return best;
            int mid = (lo + hi) / 2;
            if (at <= mid) {
                node = 2 * node;
                hi = mid;
            } else {
                node = 2 * node + 1;
                lo = mid + 1;
            }
        }
    }
};

long long cheapestTow(int n, int w, const vector<long long>& fee, const vector<long long>& rate, const vector<long long>& load) {
    vector<long long> xs(load);
    sort(xs.begin(), xs.end());
    xs.erase(unique(xs.begin(), xs.end()), xs.end());
    Tree older(xs), newer(xs);
    vector<long long> base(n);
    vector<size_t> mark(n);
    int first = 0, split = 0;
    long long dp = 0;
    for (int i = 1; i < n; i++) {
        base[i - 1] = (int)(unsigned)(dp + fee[i - 1]);
        newer.insert(rate[i - 1], base[i - 1]);
        while (first < i - w) {
            if (first == split) {
                for (int j = i - 1; j >= first; j--) {
                    mark[j] = older.log.size();
                    older.insert(rate[j], base[j]);
                }
                split = i;
                newer.undo(0);
            }
            older.undo(mark[first]);
            first++;
        }
        int at = lower_bound(xs.begin(), xs.end(), load[i]) - xs.begin();
        dp = min(older.ask(at), newer.ask(at));  // viz: stop
    }
    return dp;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, w;
    cin >> n >> w;
    vector<long long> fee(n), rate(n), load(n);
    for (auto& v : fee) cin >> v;
    for (auto& v : rate) cin >> v;
    for (auto& v : load) cin >> v;
    cout << cheapestTow(n, w, fee, rate, load) << '\n';
    return 0;
}
