#include <bits/stdc++.h>
using namespace std;

// Correct but slow: take the bags in input order and insert each one where it adds the least waiting
// to the order built so far (the last such place, so equal ratios keep the input order). Finding the
// place scans the whole list and inserting shifts it: about n^2 / 2 = 5 * 10^9 steps for 10^5 bags.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<long long> t(n), w(n);
    for (int i = 0; i < n; i++) cin >> t[i] >> w[i];
    vector<int> order;
    order.reserve(n);
    for (int j = 0; j < n; j++) {
        // cost of putting j at place p: w[j] * (time of the first p bags + t[j]) + t[j] * (weight after p)
        long long weightAfter = 0;
        for (int q : order) weightAfter += w[q];
        long long timeBefore = 0, bestCost = LLONG_MAX;
        int bestPlace = 0;
        for (int p = 0; p <= (int)order.size(); p++) {
            long long cost = w[j] * (timeBefore + t[j]) + t[j] * weightAfter;
            if (cost <= bestCost) {
                bestCost = cost;
                bestPlace = p;
            }
            if (p < (int)order.size()) {
                timeBefore += t[order[p]];
                weightAfter -= w[order[p]];
            }
        }
        order.insert(order.begin() + bestPlace, j);
    }
    long long time = 0, total = 0;
    for (int j : order) {
        time += t[j];
        total += w[j] * time;
    }
    string out = to_string(total) + "\n";
    for (int k = 0; k < n; k++) {
        out += to_string(order[k] + 1);
        out += (k + 1 < n ? ' ' : '\n');
    }
    cout << out;
    return 0;
}
