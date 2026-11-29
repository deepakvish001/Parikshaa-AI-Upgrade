#include <bits/stdc++.h>
using namespace std;

// Return the sum of the days that ended above 0.
long long totalProfit(const vector<long long>& a) {
    long long profit = 0;
    // TODO: your code here
    return profit;
}

// Return the sum of the days that ended below 0, as a positive amount.
long long totalLoss(const vector<long long>& a) {
    long long loss = 0;
    // TODO: your code here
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
