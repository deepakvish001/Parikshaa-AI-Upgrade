#include <bits/stdc++.h>
using namespace std;

// Can every batch end at its deadline plus delay? arrivals holds {r, place of the deadline in ends}, latest first.
bool possible(long long delay, long long p, const vector<pair<long long, int>>& arrivals, const vector<long long>& ends) {
    int m = ends.size();
    // latest[x]: the latest start of the first batch, when the batches so far with
    // deadline ends[x] or earlier are packed backwards from that deadline
    vector<long long> latest(m), low, high;  // no batch may start strictly between low and high
    vector<size_t> seen(m, 0);               // how many regions latest[x] has passed
    for (int x = 0; x < m; x++) latest[x] = ends[x] + delay;
    for (auto [t, first] : arrivals) {
        long long least = LLONG_MAX;
        for (int x = first; x < m; x++) {
            long long c = latest[x] - p;
            size_t y = seen[x];
            while (y < high.size() && c < high[y]) {
                if (c > low[y]) c = low[y];
                y++;
            }
            seen[x] = y;
            latest[x] = c;
            least = min(least, c);
        }
        if (least < t) return false;
        if (least < t + p) {
            low.push_back(least - p);
            high.push_back(t);
        }
    }
    return true;
}

// r and d are 0-based. Return the smallest possible largest delay.
long long leastDelay(long long p, const vector<long long>& r, const vector<long long>& d) {
    int n = r.size();
    vector<long long> ends = d;
    sort(ends.begin(), ends.end());
    ends.erase(unique(ends.begin(), ends.end()), ends.end());
    vector<pair<long long, int>> arrivals;
    for (int i = 0; i < n; i++) {
        arrivals.push_back({r[i], (int)(lower_bound(ends.begin(), ends.end(), d[i]) - ends.begin())});
    }
    sort(arrivals.rbegin(), arrivals.rend());
    long long small = 0, large = max(0LL, arrivals[0].first + n * p - ends[0]);
    while (small < large) {
        long long middle = (small + large) / 2;
        bool works = possible(middle, p, arrivals, ends);  // viz: try
        if (works) large = middle;
        else small = middle + 1;
    }
    return small;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    long long p;
    cin >> n >> p;
    vector<long long> r(n), d(n);
    for (int i = 0; i < n; i++) cin >> r[i] >> d[i];
    cout << leastDelay(p, r, d) << '\n';
    return 0;
}
