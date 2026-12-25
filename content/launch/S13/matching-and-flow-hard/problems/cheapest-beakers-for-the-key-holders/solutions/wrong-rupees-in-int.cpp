#include <bits/stdc++.h>
using namespace std;

// keys[i] is a string of 0 and 1, need[i] is how many beakers chemist i needs. Return the fewest rupees.
long long cheapestBeakers(const vector<long long>& stock, const vector<long long>& price, const vector<string>& keys,
                          const vector<int>& need) {
    int m = stock.size();
    vector<int> order(m);  // the most expensive cupboard is bit 0
    for (int j = 0; j < m; j++) order[j] = j;
    sort(order.begin(), order.end(), [&](int a, int b) { return price[a] > price[b]; });
    vector<int> shortBy(1 << m, 0);
    vector<long long> have(1 << m, 0);
    for (size_t c = 0; c < keys.size(); c++) {
        int mask = 0;
        for (int i = 0; i < m; i++)
            if (keys[c][order[i]] == '1') mask |= 1 << i;
        shortBy[mask] += need[c];
    }
    for (int i = 0; i < m; i++)
        for (int mask = 0; mask < (1 << m); mask++)
            if (mask >> i & 1) shortBy[mask] += shortBy[mask ^ (1 << i)];
    long long best = 0, cost = 0;
    for (int i = 0; i < m; i++) {
        long long before = best;
        for (int mask = 1 << i; mask < (2 << i); mask++) {
            have[mask] = have[mask ^ (1 << i)] + stock[order[i]];
            best = max(best, shortBy[mask] - have[mask]);  // viz: check
        }
        cost += (best - before) * price[order[i]];
    }
    return cost;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int m, k;
    cin >> m >> k;
    vector<long long> stock(m), price(m);
    for (auto& s : stock) cin >> s;
    for (auto& p : price) cin >> p;
    vector<string> keys(k);
    vector<int> need(k);
    for (int i = 0; i < k; i++) cin >> keys[i] >> need[i];
    cout << cheapestBeakers(stock, price, keys, need) << '\n';
    return 0;
}
