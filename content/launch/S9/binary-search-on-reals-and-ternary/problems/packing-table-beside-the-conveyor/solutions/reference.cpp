#include <bits/stdc++.h>
using namespace std;

// Return the smallest total walking.
double bestTableCost(const vector<int>& x, const vector<int>& y, const vector<int>& w) {
    double low = 10001, high = -10001;
    for (int a : x) {
        low = min(low, (double)a), high = max(high, (double)a);  // viz: shelf
    }
    auto cost = [&](double p) {
        double total = 0;
        for (size_t i = 0; i < x.size(); i++) total += w[i] * sqrt((p - x[i]) * (p - x[i]) + (double)y[i] * y[i]);
        return total;
    };
    for (int it = 0; it < 90; it++) {
        double third = (high - low) / 3;
        double left = low + third, right = high - third;
        if (cost(left) < cost(right)) high = right;
        else low = left;
    }
    return cost(low);  // viz: done
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<int> x(n), y(n), w(n);
    for (int i = 0; i < n; i++) cin >> x[i] >> y[i] >> w[i];
    printf("%.9f\n", bestTableCost(x, y, w));
    return 0;
}
