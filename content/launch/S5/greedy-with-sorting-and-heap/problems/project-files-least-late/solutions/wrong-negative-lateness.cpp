#include <bits/stdc++.h>
using namespace std;

// Wrong: the right order, but worst starts at the smallest long long and is never clamped at 0.
// When every file is early it prints a negative "lateness" instead of 0.
long long leastLateness(const vector<long long>& hours, const vector<long long>& due) {
    int n = hours.size();
    vector<int> order(n);
    iota(order.begin(), order.end(), 0);
    sort(order.begin(), order.end(), [&](int x, int y) { return due[x] < due[y]; });
    long long clock = 0, worst = LLONG_MIN;
    for (int i : order) {
        clock += hours[i];
        worst = max(worst, clock - due[i]);
    }
    return worst;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int t;
    cin >> t;
    while (t--) {
        int n;
        cin >> n;
        vector<long long> hours(n), due(n);
        for (int i = 0; i < n; i++) cin >> hours[i] >> due[i];
        cout << leastLateness(hours, due) << '\n';
    }
    return 0;
}
