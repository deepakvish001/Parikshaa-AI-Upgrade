#include <bits/stdc++.h>
using namespace std;

// Return the largest total profit with at most k deals.
long long bestProfit(int k, const vector<long long>& price) {
    k = min(k, (int)price.size() / 2);
    vector<int> freeMoney(k + 1, 0), hold(k + 1, -2000000000);
    for (int today : price) {
        for (int j = 1; j <= k; j++) {
            hold[j] = max(hold[j], (int)((unsigned)freeMoney[j - 1] - (unsigned)today));
            int sum = (int)((unsigned)hold[j] + (unsigned)today);
            if (sum > freeMoney[j]) freeMoney[j] = sum;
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
