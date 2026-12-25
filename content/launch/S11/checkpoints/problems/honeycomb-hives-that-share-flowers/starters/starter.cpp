#include <bits/stdc++.h>
using namespace std;

struct Band {
    vector<long long> low, high;
};

static long long oneWay(const Band& d) {
    vector<long long> ends = d.high;
    sort(ends.begin(), ends.end());
    long long total = 0;
    for (long long v : d.low) total += lower_bound(ends.begin(), ends.end(), v) - ends.begin();
    return total;
}

static long long twoWays(const Band& first, const Band& second) {
    int n = first.low.size();
    vector<long long> keys = second.high;
    sort(keys.begin(), keys.end());
    vector<pair<long long, long long>> byEnd(n), byStart(n);
    for (int i = 0; i < n; i++) {
        byEnd[i] = {first.high[i], second.high[i]};
        byStart[i] = {first.low[i], second.low[i]};
    }
    sort(byEnd.begin(), byEnd.end());
    sort(byStart.begin(), byStart.end());
    vector<int> tree(n + 1, 0);
    long long total = 0;
    int at = 0;
    for (auto [start, other] : byStart) {
        while (at < n && byEnd[at].first < start) {
            for (int i = lower_bound(keys.begin(), keys.end(), byEnd[at].second) - keys.begin() + 1; i <= n; i += i & -i) tree[i]++;
            at++;
        }
        for (int i = lower_bound(keys.begin(), keys.end(), other) - keys.begin(); i > 0; i &= i - 1) total += tree[i];
    }
    return total;
}

long long sharingPairs(const vector<long long>& a, const vector<long long>& b, const vector<long long>& r) {
    // TODO: your code here
    return 0;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    // read the input, solve, print
    return 0;
}
