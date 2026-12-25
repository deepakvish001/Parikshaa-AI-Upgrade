#include <bits/stdc++.h>
using namespace std;

// Return the largest total profit with at most k deals.
long long bestProfit(int k, const vector<long long>& price) {
    k = min(k, (int)price.size() / 2);
    vector<long long> freeMoney(k + 1, 0), hold(k + 1, -(long long)1e18);
    for (long long today : price) {
        for (int j = 1; j <= k; j++) {
            hold[j] = max(hold[j], freeMoney[j - 1] - today);
            if (hold[j] + today > freeMoney[j]) {
                freeMoney[j] = hold[j] + today;  // viz: sell
            }
        }
    }
    return freeMoney[k];
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, k;
    cin >> n >> k;
    vector<long long> price(n);
    for (auto& p : price) cin >> p;
    cout << bestProfit(k, price) << '\n';
    return 0;
}
