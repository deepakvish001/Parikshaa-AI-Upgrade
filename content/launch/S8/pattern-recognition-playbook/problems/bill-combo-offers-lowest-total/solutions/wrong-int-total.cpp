#include <bits/stdc++.h>
using namespace std;

// Return the lowest total of the bill.
long long lowestBill(const vector<long long>& price, long long d) {
    int n = price.size();
    vector<long long> best(n + 1, 0);
    for (int i = 1; i <= n; i++) {
        long long low = best[i - 1] + price[i - 1];
        if (i >= 2) low = std::min(low, best[i - 2] + std::max(0LL, price[i - 2] + price[i - 1] - d));
        if (i >= 3) {
            long long a = price[i - 3], b = price[i - 2], c = price[i - 1];
            low = std::min(low, best[i - 3] + a + b + c - std::min({a, b, c}));
        }
        best[i] = low;  // viz: fill
    }
    return (int)best[n];
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    long long d;
    cin >> n >> d;
    vector<long long> price(n);
    for (auto& x : price) cin >> x;
    cout << lowestBill(price, d) << '\n';
    return 0;
}
