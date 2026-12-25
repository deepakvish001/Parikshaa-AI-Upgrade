#include <bits/stdc++.h>
using namespace std;

long long lastMinute(int n, int L, int k, const vector<int>& p) {
    vector<int> stops = p;
    sort(stops.begin(), stops.end());
    vector<pair<int, int>> held;
    for (int stop : stops) {
        if (held.empty() || held.back().first != stop) held.push_back({stop, 0});
        held.back().second++;
    }
    long long low = n - 1, high = stops.back() + 1LL * n * L;
    while (low < high) {
        long long mid = (low + high) / 2, extra = 0;
        for (auto& [stop, many] : held) {
            long long room = mid >= stop ? (mid - stop) / L + 1 : 0;
            if (many > room) extra += many - room;
        }
        if (extra <= k) high = mid;  // viz: fits
        else low = mid + 1;  // viz: tight
    }
    return low;
}

int main() {
    int n, L, k;
    cin >> n >> L >> k;
    vector<int> p(n);
    for (int& x : p) cin >> x;
    cout << lastMinute(n, L, k, p) << '\n';
    return 0;
}
