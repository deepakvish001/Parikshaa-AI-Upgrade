#include <bits/stdc++.h>
using namespace std;

int bestPay(int n, const vector<int>& days, const vector<int>& due, const vector<int>& pay) {
    vector<int> order(n);
    iota(order.begin(), order.end(), 0);
    sort(order.begin(), order.end(), [&](int a, int b) { return due[a] < due[b]; });
    vector<int> best(*max_element(due.begin(), due.end()) + 1, 0);
    for (int i : order) {
        for (int t = due[i]; t >= days[i]; t--)
            if (best[t - days[i]] + pay[i] > best[t]) best[t] = best[t - days[i]] + pay[i];
        int now = best[due[i]];  // viz: field
        (void)now;
    }
    return *max_element(best.begin(), best.end());
}

int main() {
    int n;
    cin >> n;
    vector<int> days(n), due(n), pay(n);
    for (int i = 0; i < n; i++) cin >> days[i] >> due[i] >> pay[i];
    cout << bestPay(n, days, due, pay) << '\n';
    return 0;
}
