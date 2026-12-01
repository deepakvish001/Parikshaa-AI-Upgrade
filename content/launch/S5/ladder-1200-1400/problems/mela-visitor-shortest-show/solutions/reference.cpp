#include <bits/stdc++.h>
using namespace std;

// Answer the visitors in order of arrival time. Shows that have started wait in a min-heap keyed by
// length; a show that has already ended is thrown away only when it reaches the top (lazy deletion).
vector<long long> shortestShows(vector<pair<long long, long long>> shows, const vector<long long>& times) {
    int q = times.size();
    vector<int> order(q);
    iota(order.begin(), order.end(), 0);
    sort(order.begin(), order.end(), [&](int a, int b) { return times[a] < times[b]; });
    sort(shows.begin(), shows.end());
    vector<long long> ans(q, -1);
    // (length, end): the smallest length on top
    priority_queue<pair<long long, long long>, vector<pair<long long, long long>>, greater<>> heap;
    size_t k = 0;
    for (int j : order) {
        long long t = times[j];
        while (k < shows.size() && shows[k].first <= t) {
            heap.push({shows[k].second - shows[k].first + 1, shows[k].second});  // viz: push
            k++;
        }
        while (!heap.empty() && heap.top().second < t) {
            heap.pop();  // viz: drop
        }
        ans[j] = heap.empty() ? -1 : heap.top().first;  // viz: answer
    }
    return ans;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, q;
    cin >> n >> q;
    vector<pair<long long, long long>> shows(n);
    for (auto& s : shows) cin >> s.first >> s.second;
    vector<long long> times(q);
    for (auto& t : times) cin >> t;
    vector<long long> ans = shortestShows(shows, times);
    string out;
    for (long long a : ans) {
        out += to_string(a);
        out += '\n';
    }
    cout << out;
    return 0;
}
