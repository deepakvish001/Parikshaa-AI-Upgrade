#include <bits/stdc++.h>
using namespace std;

// Bug: sorts correctly but treats 2 reports as the same spot when only their x is equal.
// (1, 2) and (1, 5) are different spots, yet they are counted as a pair.
struct Point {
    int x, y;
    bool operator<(const Point& o) const { return x != o.x ? x < o.x : y < o.y; }
};

int main() {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    vector<Point> p(n);
    for (auto& q : p)
        if (scanf("%d %d", &q.x, &q.y) != 2) return 0;
    sort(p.begin(), p.end());
    long long pairs = 0;
    int start = 0;
    for (int i = 1; i <= n; i++) {
        if (i == n || p[i].x != p[start].x) {
            long long f = i - start;
            pairs += f * (f - 1) / 2;
            start = i;
        }
    }
    printf("%lld\n", pairs);
    return 0;
}
