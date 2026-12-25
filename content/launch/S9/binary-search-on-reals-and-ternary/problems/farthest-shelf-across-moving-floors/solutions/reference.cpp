#include <bits/stdc++.h>
using namespace std;

// Return the largest sideways distance, or -1.
double farthest(const vector<int>& h, const vector<int>& v, int T) {
    int n = h.size();
    int top = *max_element(v.begin(), v.end());
    double straight = 0;
    for (int i = 0; i < n; i++) {
        straight += (double)h[i] / v[i];  // viz: zone
    }
    if (straight > T) return -1;
    double low = 0, high = 2e10;
    for (int it = 0; it < 100; it++) {
        double u = (low + high) / 2, spent = 0;
        for (int i = 0; i < n; i++) {
            double r = (double)v[i] / top;
            spent += (double)h[i] / v[i] * sqrt((1 + u * u) / (1 + (1 - r * r) * u * u));
        }
        if (spent <= T) low = u;
        else high = u;
    }
    double side = 0;
    for (int i = 0; i < n; i++) {
        double r = (double)v[i] / top;
        side += h[i] * r * low / sqrt(1 + (1 - r * r) * low * low);
    }
    return side;  // viz: done
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, T;
    cin >> n >> T;
    vector<int> h(n), v(n);
    for (int i = 0; i < n; i++) cin >> h[i] >> v[i];
    double answer = farthest(h, v, T);
    if (answer == -1) printf("-1\n");
    else printf("%.9f\n", answer);
    return 0;
}
