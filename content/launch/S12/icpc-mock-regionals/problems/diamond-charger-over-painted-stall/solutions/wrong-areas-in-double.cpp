#include <bits/stdc++.h>
using namespace std;

// Return twice the area shared by the mat and the stall.
long long sharedArea(long long cx, long long cy, long long r, long long x1, long long y1, long long x2, long long y2) {
    double total = 0;
    for (int i = 0; i < 2; i++) {
        for (int j = 0; j < 2; j++) {
            long long dx = (i ? x2 : x1) - cx, dy = (j ? y2 : y1) - cy;
            long long a = min(llabs(dx), r), b = min(llabs(dy), r);
            long long over = max(0LL, a + b - r);
            double part = 2.0 * a * b - (double)over * over;
            int sign = (i ? 1 : -1) * (j ? 1 : -1) * (dx >= 0 ? 1 : -1) * (dy >= 0 ? 1 : -1);
            total += sign * part;  // viz: corner
        }
    }
    return llround(total);
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int t;
    cin >> t;
    while (t--) {
        long long cx, cy, r, x1, y1, x2, y2;
        cin >> cx >> cy >> r >> x1 >> y1 >> x2 >> y2;
        cout << sharedArea(cx, cy, r, x1, y1, x2, y2) << '\n';
    }
    return 0;
}
