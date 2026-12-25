#include <bits/stdc++.h>
using namespace std;

const long long P = 1000000007;

long long inverse(long long v) {
    long long r = 1, e = P - 2;
    v = (v % P + P) % P;
    while (e) {
        if (e & 1) r = r * v % P;
        v = v * v % P;
        e >>= 1;
    }
    return r;
}

// points are {x, y}. Return {a, b, c}.
array<long long, 3> findRule(const vector<pair<long long, long long>>& points) {
    int n = points.size();
    mt19937_64 rng(chrono::steady_clock::now().time_since_epoch().count());
    while (true) {
        int i = rng() % n, j = rng() % n, k = rng() % n;
        if (i == j || j == k || i == k) continue;
        auto [x1, y1] = points[i];
        auto [x2, y2] = points[j];
        auto [x3, y3] = points[k];
        long long s1 = (y2 - y1 + P) % P * inverse(x2 - x1) % P;
        long long s2 = (y3 - y2 + P) % P * inverse(x3 - x2) % P;
        long long a = (s2 - s1 + P) % P * inverse(x3 - x1) % P;
        long long b = (s1 - a * ((x1 + x2) % P) % P + P) % P;
        long long c = (y1 - x1 * ((b + a * x1) % P) % P + P) % P;
        int fits = 0;
        for (auto [x, y] : points) {
            fits += ((a * x + b) % P * x + c) % P == y;  // viz: test
        }
        if (fits >= n / 2 + 2) return {a, b, c};
    }
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<pair<long long, long long>> points(n);
    for (auto& [x, y] : points) cin >> x >> y;
    auto answer = findRule(points);
    cout << answer[0] << ' ' << answer[1] << ' ' << answer[2] << '\n';
    return 0;
}
