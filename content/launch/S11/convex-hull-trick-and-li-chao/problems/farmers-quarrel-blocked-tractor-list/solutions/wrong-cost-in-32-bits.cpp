#include <bits/stdc++.h>
using namespace std;

vector<long long> cheapestAllowed(int n, int q, const vector<long long>& fee, const vector<long long>& rate,
                                  const vector<long long>& h, vector<vector<int>> banned) {
    vector<vector<pair<long long, long long>>> hulls(2 * n);
    vector<int> order(n);
    iota(order.begin(), order.end(), 0);
    sort(order.begin(), order.end(), [&](int a, int b) {
        if (rate[a] != rate[b]) return rate[a] > rate[b];
        return fee[a] < fee[b];
    });
    for (int i : order) {
        long long m = rate[i], b = fee[i];
        for (int node = i + n; node; node >>= 1) {
            auto& hull = hulls[node];
            if (!hull.empty() && hull.back().first == m) continue;
            while (hull.size() > 1) {
                auto [m1, b1] = hull[hull.size() - 2];
                auto [m2, b2] = hull.back();
                if ((b - b1) * (m1 - m2) > (b2 - b1) * (m1 - m)) break;
                hull.pop_back();
            }
            hull.push_back({m, b});
        }
    }
    vector<int> pointer(2 * n, 0), farmers(q);
    iota(farmers.begin(), farmers.end(), 0);
    sort(farmers.begin(), farmers.end(), [&](int a, int b) { return h[a] < h[b]; });
    vector<long long> best(q, -1);
    for (int j : farmers) {
        long long t = h[j], value = -1;
        auto visit = [&](int node) {
            auto& hull = hulls[node];
            int k = pointer[node];
            long long cost = (int)(unsigned)(hull[k].first * t) + hull[k].second;
            while (k + 1 < (int)hull.size()) {
                long long later = (int)(unsigned)(hull[k + 1].first * t) + hull[k + 1].second;
                if (later > cost) break;
                cost = later;
                k++;
            }
            pointer[node] = k;
            if (value < 0 || cost < value) value = cost;
        };
        sort(banned[j].begin(), banned[j].end());
        banned[j].push_back(n + 1);
        int left = 0;
        for (int stop : banned[j]) {
            for (int lo = left + n, hi = stop - 1 + n; lo < hi; lo >>= 1, hi >>= 1) {
                if (lo & 1) visit(lo++);
                if (hi & 1) visit(--hi);
            }
            left = stop;
        }
        best[j] = value;  // viz: farmer
    }
    return best;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, q;
    cin >> n >> q;
    vector<long long> fee(n), rate(n), h(q);
    for (int i = 0; i < n; i++) cin >> fee[i] >> rate[i];
    vector<vector<int>> banned(q);
    for (int j = 0; j < q; j++) {
        int c;
        cin >> h[j] >> c;
        banned[j].resize(c);
        for (int& x : banned[j]) cin >> x;
    }
    for (long long v : cheapestAllowed(n, q, fee, rate, h, banned)) cout << v << ' ';
    cout << '\n';
    return 0;
}
