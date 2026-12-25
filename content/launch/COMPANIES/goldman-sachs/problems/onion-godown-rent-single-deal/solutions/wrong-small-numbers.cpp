#include <bits/stdc++.h>
using namespace std;

// price[0] is the price of day 1. Return {profit, buy day, sell day}.
array<long long, 3> bestDeal(int k, long long c, const vector<long long>& price) {
    long long low = LLONG_MAX, buy = 0;
    array<long long, 3> best = {0, 0, 0};
    for (long long s = k + 1; s <= (long long)price.size(); s++) {
        long long b = s - k;
        int key = (int)price[b - 1] - (int)c * (int)b;
        if (key <= low) { low = key; buy = b; }
        long long profit = price[s - 1] - c * s - low;  // viz: sell
        if (profit > best[0] || (profit == best[0] && profit > 0 && s - buy < best[2] - best[1])) best = {profit, buy, s};
    }
    return best;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, k;
    long long c;
    cin >> n >> k >> c;
    vector<long long> price(n);
    for (auto& p : price) cin >> p;
    auto r = bestDeal(k, c, price);
    cout << r[0] << ' ' << r[1] << ' ' << r[2] << '\n';
    return 0;
}
