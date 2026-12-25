#include <bits/stdc++.h>
using namespace std;

// grains: {protein, price}. days: {L, R, s}. Return {p, d} for each day, {0, 0} when no mix fits.
vector<pair<long long, long long>> cheapestMix(vector<pair<int, int>> grains, const vector<array<int, 3>>& days) {
    sort(grains.begin(), grains.end());
    vector<long long> xs, ys;
    for (auto [x, y] : grains) {
        if (!xs.empty() && xs.back() == x) continue;
        while (xs.size() > 1) {
            int k = xs.size() - 1;
            if ((xs[k] - xs[k - 1]) * (y - ys[k - 1]) > (ys[k] - ys[k - 1]) * (x - xs[k - 1])) break;
            xs.pop_back();
            ys.pop_back();
        }
        xs.push_back(x);
        ys.push_back(y);
    }
    int m = xs.size();
    vector<pair<long long, long long>> answers;
    for (const auto& day : days) {
        long long low = std::max<long long>(day[0], xs[0]), high = std::min<long long>(day[1], xs[m - 1]), s = day[2];
        if (low > high) {
            answers.push_back({0, 0});
            continue;
        }
        int lo = 0, hi = m - 1;
        while (lo < hi) {
            int mid = (lo + hi) / 2;
            if (ys[mid + 1] - ys[mid] >= s * (xs[mid + 1] - xs[mid])) hi = mid;
            else lo = mid + 1;
        }
        long long t = xs[lo];  // viz: corner
        t = std::min(std::max(t, low), high);
        int i = upper_bound(xs.begin(), xs.end(), t) - xs.begin() - 1;
        long long p = ys[i] - (int)s * (int)t, d = 1;
        if (xs[i] < t) {
            d = xs[i + 1] - xs[i];
            p = (ys[i] - (int)s * (int)t) * d + (ys[i + 1] - ys[i]) * (t - xs[i]);
        }
        long long g = std::gcd(p, d);
        answers.push_back({p / g, d / g});  // viz: answer
    }
    return answers;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, q;
    cin >> n >> q;
    vector<pair<int, int>> grains(n);
    for (auto& [x, y] : grains) cin >> x >> y;
    vector<array<int, 3>> days(q);
    for (auto& day : days) cin >> day[0] >> day[1] >> day[2];
    for (auto [p, d] : cheapestMix(grains, days)) {
        if (d == 0) cout << -1 << '\n';
        else cout << p << ' ' << d << '\n';
    }
    return 0;
}
