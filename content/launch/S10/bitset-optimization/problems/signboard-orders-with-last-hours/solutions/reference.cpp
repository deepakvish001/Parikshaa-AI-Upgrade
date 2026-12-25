#include <bits/stdc++.h>
using namespace std;

static bitset<1000001> reach;

int busiestHours(const vector<int>& t, const vector<int>& d) {
    vector<pair<int, int>> orders;
    for (size_t i = 0; i < t.size(); i++) orders.push_back({d[i], t[i]});
    sort(orders.begin(), orders.end());
    reach.reset();
    reach[0] = 1;
    for (auto [last, hours] : orders) {
        int room = last - hours;
        if (room < 0) continue;
        int cut = 1000000 - room;
        reach |= ((reach << cut) >> cut) << hours;  // viz: order
    }
    int best = 1000000;
    while (!reach[best]) best--;
    return best;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<int> t(n), d(n);
    for (int i = 0; i < n; i++) cin >> t[i] >> d[i];
    cout << busiestHours(t, d) << '\n';
    return 0;
}
