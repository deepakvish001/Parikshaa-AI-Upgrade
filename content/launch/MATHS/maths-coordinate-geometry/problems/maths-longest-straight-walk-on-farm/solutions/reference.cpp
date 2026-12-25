#include <bits/stdc++.h>
using namespace std;

// Return {steps, dx, dy} of the longest straight stretch.
array<long long, 3> longestStraight(const vector<long long>& x, const vector<long long>& y) {
    long long best = 0, run = 0, bx = 0, by = 0, lx = 0, ly = 0;
    for (size_t i = 1; i < x.size(); i++) {
        long long dx = x[i] - x[i - 1], dy = y[i] - y[i - 1];
        long long g = std::__gcd(llabs(dx), llabs(dy));
        dx /= g;
        dy /= g;
        run = (dx == lx && dy == ly) ? run + 1 : 1;  // viz: walk
        lx = dx;
        ly = dy;
        if (run > best) {
            best = run;
            bx = dx;
            by = dy;
        }
    }
    return {best, bx, by};
}

int main() {
    int n;
    cin >> n;
    vector<long long> x(n), y(n);
    for (int i = 0; i < n; i++) cin >> x[i] >> y[i];
    auto r = longestStraight(x, y);
    cout << r[0] << ' ' << r[1] << ' ' << r[2] << '\n';
    return 0;
}
