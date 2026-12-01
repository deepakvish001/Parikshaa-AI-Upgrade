#include <bits/stdc++.h>
using namespace std;

// One file at a time, from hour 0, no breaks. A file that ends at hour T is late by max(0, T - due).
// Exchange argument: the file with the earlier due hour should go first, so sort by due hour.
long long leastLateness(const vector<long long>& hours, const vector<long long>& due) {
    int n = hours.size();
    vector<int> order(n);
    iota(order.begin(), order.end(), 0);
    sort(order.begin(), order.end(), [&](int x, int y) { return due[x] < due[y]; });
    long long clock = 0, worst = 0;
    for (int i : order) {
        long long p = hours[i], d = due[i];
        clock += p;  // viz: work
        long long late = clock - d;
        worst = max(worst, late);  // viz: late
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
