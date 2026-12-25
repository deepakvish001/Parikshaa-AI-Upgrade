#include <bits/stdc++.h>
using namespace std;

// Return how many houses are as far from (ax, ay) as from (bx, by).
long long tiedHouses(long long w, long long h, long long ax, long long ay, long long bx, long long by) {
    if (llabs(ax - bx) < llabs(ay - by)) {
        swap(w, h);
        swap(ax, ay);  // viz: turn
        swap(bx, by);
    }
    if (ax > bx) {
        swap(ax, bx);  // viz: left
        swap(ay, by);
    }
    if (ay > by) {
        ay = h - ay;  // viz: flip
        by = h - by;
    }
    long long dx = bx - ax, dy = by - ay;
    if ((dx - dy) % 2 != 0) return 0;
    if (dy == 0) return h + 1;  // viz: straight
    long long low = ay + 1, high = h - by + 1;
    long long total = 0;
    if (dx == dy) {
        total = dx - 1 + (int)(ax + 1) * (int)high + (int)(w - bx + 1) * (int)low;  // viz: corners
    } else {
        total = dy - 1 + low + high;  // viz: line
    }
    return total;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int t;
    cin >> t;
    while (t--) {
        long long w, h, ax, ay, bx, by;
        cin >> w >> h >> ax >> ay >> bx >> by;
        cout << tiedHouses(w, h, ax, ay, bx, by) << '\n';
    }
    return 0;
}
