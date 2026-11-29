#include <bits/stdc++.h>
using namespace std;

// Wrong: picks the plan with the most days per rupee, as a shopper might, and prints its cost
// without checking the budget. But rounding up can make a "worse" plan cheaper, and the
// best-ratio plan may be over the budget.
int main() {
    int k, t;
    cin >> k >> t;
    vector<long long> prices(k), days(k);
    for (int p = 0; p < k; p++) cin >> prices[p] >> days[p];
    int pick = 0;
    for (int p = 1; p < k; p++) {
        // days[p] / prices[p] > days[pick] / prices[pick], without fractions
        if (days[p] * prices[pick] > days[pick] * prices[p]) pick = p;
    }
    while (t--) {
        long long budget, need;
        cin >> budget >> need;
        long long times = (need + days[pick] - 1) / days[pick];
        cout << times * prices[pick] << '\n';
    }
    return 0;
}
