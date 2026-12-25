#include <bits/stdc++.h>
using namespace std;

// Return the number of lattice points with x + y even on the segment.
long long dotsUnder(long long x1, long long y1, long long x2, long long y2) {
    long long dx = x2 - x1, dy = y2 - y1;
    long long a = llabs(dx), b = llabs(dy);
    while (b) {
        long long r = a % b;
        a = b;
        b = r;
    }
    long long g = a;  // viz: seg
    long long first = llabs(x1 + y1) % 2;
    if (g == 0) return 1 - first;
    volatile long long seen = 0;
    for (long long t = 0; t <= g; t++)
        if (llabs(x1 + y1 + t * (dx / g + dy / g)) % 2 == 0) seen = seen + 1;
    return seen;
    return first ? (g + 1) / 2 : g / 2 + 1;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int q;
    cin >> q;
    while (q--) {
        long long x1, y1, x2, y2;
        cin >> x1 >> y1 >> x2 >> y2;
        cout << dotsUnder(x1, y1, x2, y2) << '\n';
    }
    return 0;
}
