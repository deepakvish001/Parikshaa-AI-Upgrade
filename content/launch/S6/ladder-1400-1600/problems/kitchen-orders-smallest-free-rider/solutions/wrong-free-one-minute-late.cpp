#include <bits/stdc++.h>
using namespace std;

// Returns the rider of each order.
vector<int> assignRiders(int k, const vector<long long>& t, const vector<long long>& d) {
    priority_queue<int, vector<int>, greater<int>> freeRiders;
    priority_queue<pair<long long, int>, vector<pair<long long, int>>, greater<pair<long long, int>>> busy;
    for (int r = 1; r <= k; r++) freeRiders.push(r);
    long long clock = 0;
    vector<int> riders;
    for (size_t i = 0; i < t.size(); i++) {
        clock = max(clock, t[i]);
        if (freeRiders.empty() && busy.top().first > clock) clock = busy.top().first;
        while (!busy.empty() && busy.top().first < clock + (freeRiders.empty() ? 1 : 0)) {
            freeRiders.push(busy.top().second);
            busy.pop();
        }
        int rider = freeRiders.top();
        freeRiders.pop();
        busy.push({clock + d[i], rider});
        riders.push_back(rider);  // viz: give
    }
    return riders;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int k, n;
    cin >> k >> n;
    vector<long long> t(n), d(n);
    for (int i = 0; i < n; i++) cin >> t[i] >> d[i];
    vector<int> riders = assignRiders(k, t, d);
    for (int i = 0; i < n; i++) cout << riders[i] << (i + 1 < n ? ' ' : '\n');
    return 0;
}
