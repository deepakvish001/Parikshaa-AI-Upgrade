#include <bits/stdc++.h>
using namespace std;

// Add up the days that ended above 0. 10^5 days of 10^9 is 10^14, so the sum is long long.
long long totalProfit(const vector<long long>& a) {
    long long profit = 0;
    for (int i = 0; i < (int)a.size(); i++) {
        if (a[i] > 0) {
            profit += a[i];  // viz: gain
        }
    }
    return profit;
}

// Add up the days that ended below 0, as positive amounts: a day of -450 is a loss of 450.
long long totalLoss(const vector<long long>& a) {
    long long loss = 0;
    for (int i = 0; i < (int)a.size(); i++) {
        if (a[i] < 0) {
            loss += -a[i];  // viz: lose
        }
    }
    return loss;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<long long> a(n);
    for (int i = 0; i < n; i++) cin >> a[i];
    long long profit = totalProfit(a);
    long long loss = totalLoss(a);
    cout << profit << ' ' << loss << ' ' << profit - loss << '\n';
    return 0;
}
