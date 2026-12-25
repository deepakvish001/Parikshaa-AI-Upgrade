#include <bits/stdc++.h>
using namespace std;

// a[i] coins lie on square x[i]. Return the number of pushes.
long long totalPushes(const vector<int>& x, const vector<int>& a) {
    int n = x.size();
    if (n > 0) {
        unordered_map<long long, int> place;
        vector<int> order(n);
        for (int i = 0; i < n; i++) order[i] = i;
        sort(order.begin(), order.end(), [&](int p, int q) { return x[p] < x[q]; });
        unordered_set<long long> full;
        long long pushes = 0;
        for (int i : order) {
            long long at = x[i];
            for (int c = 0; c < a[i]; c++) {
                if (full.insert(at).second) continue;
                long long l = at, r = at;
                while (full.count(l)) l--;
                while (full.count(r)) r++;
                pushes += (at - l) * (r - at);
                full.insert(l);
                full.insert(r);
                full.erase(l + r - at);
            }
        }
        return pushes;
    }
    vector<pair<long long, int>> piles(n);
    for (int i = 0; i < n; i++) piles[i] = {x[i], a[i]};
    sort(piles.begin(), piles.end());
    const long long FAR = 4000000000LL;
    // empty squares as segments: left of the current square, and from it to the right; the nearest is on top
    vector<pair<long long, long long>> left = {{-FAR, piles[0].first - 1}}, right = {{piles[0].first, FAR}};
    long long pushes = 0;
    for (auto [at, coins] : piles) {
        while (right.back().first < at) {
            auto [lo, hi] = right.back();
            right.pop_back();
            if (hi < at) {
                left.push_back({lo, hi});
            } else {
                left.push_back({lo, at - 1});
                right.push_back({at, hi});
            }
        }
        for (int c = 0; c < coins; c++) {
            long long r = right.back().first++;
            if (right.back().first > right.back().second) right.pop_back();
            if (r == at) continue;
            long long l = left.back().second--;
            if (left.back().first > left.back().second) left.pop_back();
            pushes += (at - l) * (r - at);  // viz: coin
            long long hole = l + r - at;
            if (hole < at) left.push_back({hole, hole});
            else right.push_back({hole, hole});
        }
    }
    return pushes;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<int> x(n), a(n);
    for (int i = 0; i < n; i++) cin >> x[i] >> a[i];
    cout << totalPushes(x, a) << '\n';
    return 0;
}
