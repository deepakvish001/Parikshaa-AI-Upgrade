#include <bits/stdc++.h>
using namespace std;

static bool enough(long long t, long long size, long long k, const vector<pair<long long, long long>>& lamps) {
    long long width = 2 * t + 1, litTo = 0, reach = 0, used = 0;
    for (const auto& p : lamps) {
        long long r = t - p.second;
        if (r < 0) continue;
        long long a = p.first - r;
        if (a > litTo + 1) {
            long long first = std::max(litTo, reach) + 1;
            if (first < a) {
                long long need = (a - first + width - 1) / width;
                used += need;
                reach = first + need * width - 1;
            }
        }
        litTo = std::max(litTo, p.first + r);
    }
    long long first = std::max(litTo, reach) + 1;
    if (first <= size) used += (size - first + width) / width;
    return used <= k;
}
// Lamp i is in cell x[i] and starts at minute s[i]. Return the first fully lit minute.
long long firstBrightMinute(long long L, long long k, const vector<long long>& x, const vector<long long>& s) {
    vector<pair<long long, long long>> lamps;
    for (size_t i = 0; i < x.size(); i++) lamps.push_back({x[i], s[i]});
    sort(lamps.begin(), lamps.end(), [](const pair<long long, long long>& p, const pair<long long, long long>& q) {
        return p.first + p.second < q.first + q.second;
    });
    long long lo = 0, hi = *min_element(s.begin(), s.end()) + L;
    while (lo < hi) {
        long long mid = (lo + hi) / 2;  // viz: try
        if (enough(mid, L, k, lamps)) {
            hi = mid;  // viz: yes
        } else {
            lo = mid + 1;  // viz: no
        }
    }
    return lo;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    long long L, k;
    int n;
    cin >> L >> n >> k;
    vector<long long> x(n), s(n);
    for (int i = 0; i < n; i++) cin >> x[i] >> s[i];
    cout << firstBrightMinute(L, k, x, s) << '\n';
    return 0;
}
