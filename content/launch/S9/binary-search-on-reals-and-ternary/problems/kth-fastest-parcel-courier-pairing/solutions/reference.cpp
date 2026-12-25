#include <bits/stdc++.h>
using namespace std;

// Return the k-th smallest dist[i] / speed[j].
double kthTime(vector<int> dist, const vector<int>& speed, long long k) {
    sort(dist.begin(), dist.end());
    double low = 0, high = 0;
    for (int s : speed) {
        high = max(high, (double)dist.back() / s);  // viz: rider
    }
    for (int it = 0; it < 60; it++) {
        double mid = (low + high) / 2;
        long long pairs = 0;
        for (int s : speed) pairs += upper_bound(dist.begin(), dist.end(), mid * s) - dist.begin();
        if (pairs >= k) high = mid;
        else low = mid;
    }
    return high;  // viz: done
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m;
    long long k;
    cin >> n >> m >> k;
    vector<int> dist(n), speed(m);
    for (int& d : dist) cin >> d;
    for (int& s : speed) cin >> s;
    printf("%.9f\n", kthTime(dist, speed, k));
    return 0;
}
