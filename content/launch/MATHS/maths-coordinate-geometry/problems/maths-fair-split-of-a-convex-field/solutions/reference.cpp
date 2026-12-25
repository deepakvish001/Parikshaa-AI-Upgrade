#include <bits/stdc++.h>
using namespace std;

// Return {k, difference of twice the areas}.
pair<int, long long> fairBund(const vector<long long>& x, const vector<long long>& y) {
    int n = x.size();
    auto wedge = [&](int i) {
        return llabs((x[i] - x[0]) * (y[i + 1] - y[0]) - (y[i] - y[0]) * (x[i + 1] - x[0]));
    };
    long long total = 0;
    for (int i = 1; i + 1 < n; i++) total += wedge(i);
    long long part = 0, best = -1;
    int bestK = 0;
    for (int k = 3; k < n; k++) {
        part += wedge(k - 2);  // viz: grow
        long long gap = llabs(total - part - part);
        if (best < 0 || gap < best) {
            best = gap;
            bestK = k;
        }
    }
    return {bestK, best};
}

int main() {
    int n;
    cin >> n;
    vector<long long> x(n), y(n);
    for (int i = 0; i < n; i++) cin >> x[i] >> y[i];
    auto a = fairBund(x, y);
    cout << a.first << ' ' << a.second << '\n';
    return 0;
}
