#include <bits/stdc++.h>
using namespace std;

vector<long long> hireCosts(int n, int q, const vector<long long>& x, const vector<long long>& fee,
                            const vector<long long>& rate, const vector<long long>& p, const vector<long long>& h) {
    const long long big = 4000000000000000000LL;
    vector<long long> best(q, big);
    for (long long side : {1LL, -1LL}) {
        vector<long long> points(q);
        for (int j = 0; j < q; j++) points[j] = h[j] + side * p[j];
        sort(points.begin(), points.end());
        points.erase(unique(points.begin(), points.end()), points.end());
        int size = points.size();
        vector<long long> slope(4 * size, 0), base(4 * size, big);
        vector<int> tractors(n), farmers(q);
        iota(tractors.begin(), tractors.end(), 0);
        iota(farmers.begin(), farmers.end(), 0);
        sort(tractors.begin(), tractors.end(), [&](int a, int b) { return side * x[a] < side * x[b]; });
        sort(farmers.begin(), farmers.end(), [&](int a, int b) { return side * p[a] < side * p[b]; });
        int k = 0;
        for (int j : farmers) {
            while (k < n && side * x[tractors[k]] <= side * p[j]) {
                int i = tractors[k++];
                long long m = rate[i], b = fee[i] - (int)(unsigned)(rate[i] * side * x[i]);
                int node = 1, lo = 0, hi = size - 1;
                while (true) {
                    int mid = (lo + hi) / 2;
                    if (m * points[mid] + b < slope[node] * points[mid] + base[node]) {
                        swap(m, slope[node]);
                        swap(b, base[node]);
                    }
                    if (lo == hi) break;
                    if (m * points[lo] + b < slope[node] * points[lo] + base[node]) {
                        node = 2 * node;
                        hi = mid;
                    } else {
                        node = 2 * node + 1;
                        lo = mid + 1;
                    }
                }
            }
            long long t = h[j] + side * p[j];
            int at = lower_bound(points.begin(), points.end(), t) - points.begin();
            int node = 1, lo = 0, hi = size - 1;
            long long value = big;
            while (true) {
                value = min(value, slope[node] * t + base[node]);
                if (lo == hi) break;
                int mid = (lo + hi) / 2;
                if (at <= mid) {
                    node = 2 * node;
                    hi = mid;
                } else {
                    node = 2 * node + 1;
                    lo = mid + 1;
                }
            }
            best[j] = min(best[j], value);  // viz: ask
        }
    }
    return best;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, q;
    cin >> n >> q;
    vector<long long> x(n), fee(n), rate(n), p(q), h(q);
    for (int i = 0; i < n; i++) cin >> x[i] >> fee[i] >> rate[i];
    for (int j = 0; j < q; j++) cin >> p[j] >> h[j];
    for (long long v : hireCosts(n, q, x, fee, rate, p, h)) cout << v << ' ';
    cout << '\n';
    return 0;
}
