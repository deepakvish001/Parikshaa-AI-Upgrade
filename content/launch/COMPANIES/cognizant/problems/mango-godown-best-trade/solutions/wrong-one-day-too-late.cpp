#include <bits/stdc++.h>
using namespace std;

long long bestProfit(const vector<long long>& price, int d, long long c) {
    long long best = 0, cheapest = LLONG_MAX;
    int n = price.size();
    for (int j = d + 1; j < n; j++) {
        int i = j - d - 1;
        cheapest = min(cheapest, price[i] - c * i);
        best = max(best, price[j] - c * j - cheapest);  // viz: sell
    }
    return best;
}

int main() {
    int n, d;
    long long c;
    cin >> n >> d >> c;
    vector<long long> price(n);
    for (auto& x : price) cin >> x;
    cout << bestProfit(price, d, c) << '\n';
    return 0;
}
