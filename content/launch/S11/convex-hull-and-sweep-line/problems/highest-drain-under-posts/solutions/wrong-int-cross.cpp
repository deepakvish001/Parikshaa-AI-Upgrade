#include <bits/stdc++.h>
using namespace std;

vector<double> drainHeights(const vector<long long>& xs, const vector<long long>& ys, const vector<long long>& asks) {
    vector<pair<long long, long long>> pts, low;
    for (size_t i = 0; i < xs.size(); i++) pts.push_back({xs[i], ys[i]});
    sort(pts.begin(), pts.end());
    for (auto [x, y] : pts) {
        if (!low.empty() && low.back().first == x) continue;
        while (low.size() >= 2) {
            auto a = low[low.size() - 2], b = low.back();
            int turn = (int)(b.first - a.first) * (int)(y - a.second) - (int)(b.second - a.second) * (int)(x - a.first);
            if (turn > 0) break;
            low.pop_back();
        }
        low.push_back({x, y});  // viz: post
    }
    vector<double> heights;
    for (long long X : asks) {
        int lo = 0, hi = low.size();
        while (hi - lo > 1) {
            int mid = (lo + hi) / 2;
            if (low[mid].first <= X) lo = mid;
            else hi = mid;
        }
        double h = low[lo].second;
        if (low[lo].first != X) {
            auto a = low[lo], b = low[lo + 1];
            h = a.second + (double)(b.second - a.second) * (X - a.first) / (b.first - a.first);
        }
        heights.push_back(h);  // viz: ask
    }
    return heights;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, q;
    cin >> n >> q;
    vector<long long> xs(n), ys(n), asks(q);
    for (int i = 0; i < n; i++) cin >> xs[i] >> ys[i];
    for (auto& X : asks) cin >> X;
    for (double h : drainHeights(xs, ys, asks)) printf("%.9f\n", h);
    return 0;
}
