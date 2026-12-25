#include <bits/stdc++.h>
using namespace std;

// x[i] is the place and w[i] the urgency of village i. Return the smallest score.
double bestCost(int n, int k, const vector<int>& x, const vector<int>& w) {
    double lo = x[0], hi = x[0];
    for (int place : x) {
        lo = place < lo ? place : lo;
        hi = place > hi ? place : hi;  // viz: span
    }
    vector<double> risk(n);
    auto score = [&](double p) {
        for (int i = 0; i < n; i++) risk[i] = w[i] * fabs(x[i] - p);
        nth_element(risk.begin(), risk.begin() + (k - 1), risk.end(), greater<double>());
        double sum = 0;
        for (int i = 0; i < k; i++) sum += risk[i];
        return sum;
    };
    for (int step = 0; step < 70; step++) {
        double third = (hi - lo) / 3;
        double left = lo + third, right = hi - third;
        if (score(left) < score(right)) hi = right;
        else lo = left;
    }
    return score(lo);
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, k;
    cin >> n >> k;
    vector<int> x(n), w(n);
    for (int i = 0; i < n; i++) cin >> x[i] >> w[i];
    cout << fixed << setprecision(9) << bestCost(n, k, x, w) << '\n';
    return 0;
}
