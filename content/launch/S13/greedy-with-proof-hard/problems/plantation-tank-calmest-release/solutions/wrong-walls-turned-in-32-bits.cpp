#include <bits/stdc++.h>
using namespace std;

// a[i] is the water of day i + 1. Return the smallest total damage.
long long leastDamage(int n, long long C, const vector<int>& a) {
    struct Point {
        long long x, y;
    };
    auto straight = [](Point p, Point q) {
        long long days = q.x - p.x, small = (q.y - p.y) / days, extra = (q.y - p.y) % days;
        return (days - extra) * small * small + extra * (small + 1) * (small + 1);
    };
    Point corner = {0, 0};  // the last bend that can no longer change
    vector<Point> walls[2] = {{corner}, {corner}};  // hulls of the lower and the upper wall
    size_t start[2] = {0, 0};  // where the corner stands in each list
    long long damage = 0, total = 0;
    for (int day = 1; day <= n; day++) {
        total += a[day - 1];
        long long lowest = day == n ? total : max(0LL, total - C);
        for (int side = 0; side < 2; side++) {
            long long y = side == 0 ? lowest : total, sign = side == 0 ? 1 : -1;
            vector<Point>&mine = walls[side], &other = walls[1 - side];
            while (mine.size() - start[side] > 1) {
                Point p = mine[mine.size() - 2], q = mine.back();
                if ((int)(sign * ((q.y - p.y) * (day - q.x) - (y - q.y) * (q.x - p.x))) > 0) break;
                mine.pop_back();
            }
            if (mine.size() - start[side] == 1) {
                while (other.size() - start[1 - side] > 1) {
                    Point next = other[start[1 - side] + 1];
                    if (sign * ((y - corner.y) * (next.x - corner.x) - (next.y - corner.y) * (day - corner.x)) <= 0) break;
                    damage += straight(corner, next);
                    corner = next;
                    start[1 - side]++;
                }
                mine.back() = corner;
            }
            mine.push_back({day, y});  // viz: wall
        }
    }
    return damage + straight(corner, {n, total});
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    long long C;
    cin >> n >> C;
    vector<int> a(n);
    for (int& x : a) cin >> x;
    cout << leastDamage(n, C, a) << '\n';
    return 0;
}
