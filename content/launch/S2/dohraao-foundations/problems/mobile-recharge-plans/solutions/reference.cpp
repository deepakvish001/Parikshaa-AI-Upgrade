#include <bits/stdc++.h>
using namespace std;

// How many recharges of `days` days cover `need` days: need / days rounded UP,
// done with whole numbers only.
long long timesNeeded(long long need, long long days) {
    return (need + days - 1) / days;
}

long long cheapest(const vector<long long> &prices, const vector<long long> &days, long long budget, long long need) {
    long long best = -1;  // -1 means "no plan fits the budget yet"
    for (size_t p = 0; p < prices.size(); p++) {
        long long times = timesNeeded(need, days[p]);
        long long cost = times * prices[p];  // viz: try
        if (cost <= budget && (best == -1 || cost < best)) {
            best = cost;  // viz: better
        }
    }
    return best;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int k, t;
    cin >> k >> t;
    vector<long long> prices(k), days(k);
    for (int p = 0; p < k; p++) cin >> prices[p] >> days[p];
    string out;
    while (t--) {
        long long budget, need;
        cin >> budget >> need;
        long long best = cheapest(prices, days, budget, need);
        out += (best != -1) ? to_string(best) : string("NONE");
        out += '\n';
    }
    cout << out;
    return 0;
}
