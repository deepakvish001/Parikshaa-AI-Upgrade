#include <bits/stdc++.h>
using namespace std;

// Return the smallest premium for serving at least goal lakh.
long long cheapestPremium(int goal, const vector<int>& a, const vector<int>& t) {
    vector<pair<int, int>> stops;
    for (size_t i = 0; i < a.size(); i++) stops.push_back({a[i], t[i]});
    sort(stops.begin(), stops.end(), [](const pair<int, int>& x, const pair<int, int>& y) {
        return x.first * y.second < y.first * x.second;
    });
    int sum = accumulate(a.begin(), a.end(), 0);
    const long long INF = 1LL << 60;
    vector<long long> cost(sum + 1, INF);
    cost[0] = 0;
    int total = 0;
    for (auto& [money, minutes] : stops) {
        total += money;
        for (int m = total; m >= money; m--)
            cost[m] = min(cost[m], cost[m - money] + (long long)minutes * m);  // viz: add
    }
    return *min_element(cost.begin() + goal, cost.end());
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, goal;
    cin >> n >> goal;
    vector<int> a(n), t(n);
    for (int i = 0; i < n; i++) cin >> a[i] >> t[i];
    cout << cheapestPremium(goal, a, t) << '\n';
    return 0;
}
