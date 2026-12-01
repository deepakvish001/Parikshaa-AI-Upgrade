#include <bits/stdc++.h>
using namespace std;

// Wrong: goes through the RUNNERS in order of their smallest size, and gives each one the
// smallest free pair that fits. A wide-range runner who comes first can take the only pair a
// narrow-range runner could use, while a bigger pair would have suited him just as well.
int mostRunners(const vector<long long>& lo, const vector<long long>& hi, const vector<long long>& sizes) {
    int n = lo.size();
    vector<int> order(n);
    iota(order.begin(), order.end(), 0);
    sort(order.begin(), order.end(), [&](int x, int y) { return lo[x] < lo[y]; });
    multiset<long long> freePairs(sizes.begin(), sizes.end());
    int matched = 0;
    for (int i : order) {
        auto it = freePairs.lower_bound(lo[i]);
        if (it != freePairs.end() && *it <= hi[i]) {
            freePairs.erase(it);
            matched++;
        }
    }
    return matched;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int t;
    cin >> t;
    while (t--) {
        int n, m;
        cin >> n >> m;
        vector<long long> lo(n), hi(n), sizes(m);
        for (int i = 0; i < n; i++) cin >> lo[i] >> hi[i];
        for (auto& x : sizes) cin >> x;
        cout << mostRunners(lo, hi, sizes) << '\n';
    }
    return 0;
}
