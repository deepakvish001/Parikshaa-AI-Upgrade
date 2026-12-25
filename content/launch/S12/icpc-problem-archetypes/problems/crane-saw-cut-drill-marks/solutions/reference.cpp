#include <bits/stdc++.h>
using namespace std;

static long long common(long long a, long long b) {
    a = llabs(a);
    b = llabs(b);
    while (b) {
        long long t = a % b;
        a = b;
        b = t;
    }
    return a;
}
long long evenCut(const vector<long long>& xs, const vector<long long>& ys) {
    int n = xs.size();
    vector<long long> area(n, 0), edge(n, 0);
    for (int k = 1; k < n; k++) {
        area[k] = area[k - 1] + xs[k - 1] * ys[k] - ys[k - 1] * xs[k];  // viz: walk
        edge[k] = edge[k - 1] + common(xs[k] - xs[k - 1], ys[k] - ys[k - 1]);
    }
    long long whole = area[n - 1] + xs[n - 1] * ys[0] - ys[n - 1] * xs[0];
    long long around = edge[n - 1] + common(xs[0] - xs[n - 1], ys[0] - ys[n - 1]);
    long long inside = (whole - around) / 2 + 1;
    long long best = LLONG_MAX;
    int j = 2;
    for (int i = 0; i < n - 2; i++) {
        int last = i == 0 ? n - 2 : n - 1;
        if (j < i + 2) j = i + 2;
        auto value = [&](int c) {
            return area[c] - area[i] + xs[c] * ys[i] - ys[c] * xs[i] - (edge[c] - edge[i]) + 1;
        };
        while (j < last && value(j) < inside) j++;
        for (int c = j - 1; c <= j; c++) {
            if (c >= i + 2) {
                long long gap = llabs(value(c) - inside);  // viz: cut
                best = min(best, gap);
            }
        }
    }
    return best;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<long long> xs(n), ys(n);
    for (int i = 0; i < n; i++) cin >> xs[i] >> ys[i];
    cout << evenCut(xs, ys) << '\n';
    return 0;
}
