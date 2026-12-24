#include <bits/stdc++.h>
using namespace std;

int bestProfit(const vector<int>& prices, int rent, int fee) {
    int freeMoney = 0, held = -prices[0];
    for (size_t i = 1; i < prices.size(); i++) {
        int kept = held - rent;
        int sold = kept + prices[i] - fee;
        int bought = freeMoney - prices[i];
        held = kept > bought ? kept : bought;
        freeMoney = freeMoney > sold ? freeMoney : sold;  // viz: day
    }
    return freeMoney;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, rent, fee;
    cin >> n >> rent >> fee;
    vector<int> prices(n);
    for (int& p : prices) cin >> p;
    cout << bestProfit(prices, rent, fee) << '\n';
    return 0;
}
