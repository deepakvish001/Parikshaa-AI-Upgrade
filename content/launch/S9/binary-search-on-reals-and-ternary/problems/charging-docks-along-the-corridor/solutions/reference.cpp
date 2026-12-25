#include <bits/stdc++.h>
using namespace std;

// Return the smallest range.
double minRange(const vector<int>& x, const vector<int>& y, int k) {
    double low = 0;
    for (int b : y) {
        low = max(low, (double)b);  // viz: point
    }
    double high = low + 2000001.0;
    int n = x.size();
    vector<pair<double, double>> spans(n);
    for (int it = 0; it < 55; it++) {
        double mid = (low + high) / 2;
        for (int i = 0; i < n; i++) {
            double h = sqrt(mid * mid - (double)y[i] * y[i]);
            spans[i] = {x[i] + h, x[i] - h};
        }
        sort(spans.begin(), spans.end());
        int used = 0;
        double last = -1e18;
        for (auto& s : spans)
            if (s.second > last) used++, last = s.first;
        if (used <= k) high = mid;
        else low = mid;
    }
    return high;  // viz: done
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, k;
    cin >> n >> k;
    vector<int> x(n), y(n);
    for (int i = 0; i < n; i++) cin >> x[i] >> y[i];
    printf("%.9f\n", minRange(x, y, k));
    return 0;
}
