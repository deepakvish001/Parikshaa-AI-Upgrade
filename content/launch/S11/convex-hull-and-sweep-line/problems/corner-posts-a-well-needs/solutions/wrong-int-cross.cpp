#include <bits/stdc++.h>
using namespace std;

vector<int> criticalCorners(const vector<long long>& xs, const vector<long long>& ys, const vector<long long>& wx, const vector<long long>& wy) {
    int n = xs.size();
    vector<int> result;
    for (size_t w = 0; w < wx.size(); w++) {
        long long px = wx[w], py = wy[w];
        auto turn = [&](int i, int j) {
            return (long long)((int)(xs[j] - xs[i]) * (int)(py - ys[i]) - (int)(ys[j] - ys[i]) * (int)(px - xs[i]));
        };
        if (turn(0, 1) < 0 || turn(0, n - 1) > 0) {
            result.push_back(-1);
            continue;
        }
        int lo = 1, hi = n - 1;
        while (hi - lo > 1) {
            int mid = (lo + hi) / 2;
            if (turn(0, mid) >= 0) lo = mid;
            else hi = mid;
        }
        if (turn(lo, lo + 1) < 0) {
            result.push_back(-1);
            continue;
        }
        set<int> near = {lo, (lo + 1) % n, n - 1, 0, 1};
        int needed = 0;
        for (int i : near)
            if (turn((i + n - 1) % n, (i + 1) % n) < 0) needed++;
        result.push_back(needed);  // viz: well
    }
    return result;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, q;
    cin >> n >> q;
    vector<long long> xs(n), ys(n), wx(q), wy(q);
    for (int i = 0; i < n; i++) cin >> xs[i] >> ys[i];
    for (int i = 0; i < q; i++) cin >> wx[i] >> wy[i];
    for (int value : criticalCorners(xs, ys, wx, wy)) cout << value << '\n';
    return 0;
}
