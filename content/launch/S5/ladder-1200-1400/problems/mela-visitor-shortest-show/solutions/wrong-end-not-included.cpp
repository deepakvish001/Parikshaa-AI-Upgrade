#include <bits/stdc++.h>
using namespace std;

// Bug: throws a show away when its end minute r is <= t, as if the show were over AT minute r. A
// visitor who arrives in the last minute of a show misses it.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, q;
    cin >> n >> q;
    vector<pair<long long, long long>> shows(n);
    for (auto& s : shows) cin >> s.first >> s.second;
    vector<long long> times(q);
    for (auto& t : times) cin >> t;
    vector<int> order(q);
    iota(order.begin(), order.end(), 0);
    sort(order.begin(), order.end(), [&](int a, int b) { return times[a] < times[b]; });
    sort(shows.begin(), shows.end());
    vector<long long> ans(q, -1);
    priority_queue<pair<long long, long long>, vector<pair<long long, long long>>, greater<>> heap;
    size_t k = 0;
    for (int j : order) {
        long long t = times[j];
        while (k < shows.size() && shows[k].first <= t) {
            heap.push({shows[k].second - shows[k].first + 1, shows[k].second});
            k++;
        }
        while (!heap.empty() && heap.top().second <= t) heap.pop();
        ans[j] = heap.empty() ? -1 : heap.top().first;
    }
    for (long long a : ans) cout << a << "\n";
    return 0;
}
