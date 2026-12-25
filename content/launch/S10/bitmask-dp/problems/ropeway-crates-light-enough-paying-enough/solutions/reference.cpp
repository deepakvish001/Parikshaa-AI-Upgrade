#include <bits/stdc++.h>
using namespace std;

static vector<pair<long long, long long>> subsets(const vector<long long>& w, const vector<long long>& f, int from, int to) {
    vector<pair<long long, long long>> out{{0, 0}};
    for (int i = from; i < to; i++) {
        size_t n = out.size();
        for (size_t k = 0; k < n; k++) out.push_back({out[k].first + w[i], out[k].second + f[i]});
    }
    return out;
}
// Return how many sets have weight <= limit and fare >= target.
long long countLoads(int n, const vector<long long>& w, const vector<long long>& f, long long limit, long long target) {
    auto left = subsets(w, f, 0, n / 2);
    auto right = subsets(w, f, n / 2, n);
    sort(left.rbegin(), left.rend());
    sort(right.begin(), right.end());
    vector<long long> fares;
    for (auto& r : right) fares.push_back(r.second);
    sort(fares.begin(), fares.end());
    fares.erase(unique(fares.begin(), fares.end()), fares.end());
    int m = fares.size();
    vector<int> tree(m + 1, 0);
    size_t added = 0;
    long long total = 0;
    for (auto& [weight, fare] : left) {
        long long room = limit - weight;
        while (added < right.size() && right[added].first <= room) {
            int at = lower_bound(fares.begin(), fares.end(), right[added].second) - fares.begin() + 1;
            for (; at <= m; at += at & -at) tree[at]++;
            added++;
        }
        int at = lower_bound(fares.begin(), fares.end(), target - fare) - fares.begin();
        long long low = 0;
        for (; at > 0; at &= at - 1) low += tree[at];
        total += (long long)added - low;  // viz: pair
    }
    return total;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    long long limit, target;
    cin >> n >> limit >> target;
    vector<long long> w(n), f(n);
    for (int i = 0; i < n; i++) cin >> w[i] >> f[i];
    cout << countLoads(n, w, f, limit, target) << '\n';
    return 0;
}
