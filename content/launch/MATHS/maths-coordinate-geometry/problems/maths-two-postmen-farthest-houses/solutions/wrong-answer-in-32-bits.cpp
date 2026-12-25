#include <bits/stdc++.h>
using namespace std;

// house i is (x[i], y[i]) of postman p[i]. Return the distance or -1.
long long farthestHouses(int n, const vector<long long>& x, const vector<long long>& y, const vector<int>& p) {
    const long long low = -1000000000000000000LL;
    long long first[4] = {low, low, low, low}, second[4] = {low, low, low, low};
    int owner[4] = {0, 0, 0, 0};
    for (int i = 0; i < n; i++) {
        long long u = x[i] + y[i], v = x[i] - y[i];  // viz: house
        long long values[4] = {u, -u, v, -v};
        for (int d = 0; d < 4; d++) {
            long long value = values[d];
            if (value > first[d]) {
                if (owner[d] != p[i]) second[d] = first[d];
                first[d] = value;
                owner[d] = p[i];
            } else if (owner[d] != p[i] && value > second[d]) {
                second[d] = value;
            }
        }
    }
    int best = -1;
    for (int d = 0; d < 4; d += 2) {
        int e = d + 1;
        if (owner[d] != owner[e]) best = max(best, (int)(first[d] + first[e]));
        else best = max({best, (int)(first[d] + second[e]), (int)(second[d] + first[e])});
    }
    return best;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<long long> x(n), y(n);
    vector<int> p(n);
    for (int i = 0; i < n; i++) cin >> x[i] >> y[i] >> p[i];
    cout << farthestHouses(n, x, y, p) << '\n';
    return 0;
}
