#include <bits/stdc++.h>
using namespace std;

long long maxEarning(const vector<int>& pay, int k) {
    const long long NONE = -1000000000000LL;
    vector<long long> best(k + 1, NONE);
    best[0] = 0;
    for (int money : pay) {
        vector<long long> after(k + 1, NONE);
        for (int heat = 0; heat <= k; heat++) {
            int cool = max(0, heat - 2);
            after[cool] = max(after[cool], best[heat]);
            if (heat < k) after[heat + 1] = max(after[heat + 1], best[heat] + money);
        }
        best = after;  // viz: day
    }
    return *max_element(best.begin(), best.end());
}

int main() {
    int n, k;
    cin >> n >> k;
    vector<int> pay(n);
    for (int& x : pay) cin >> x;
    cout << maxEarning(pay, k) << '\n';
    return 0;
}
