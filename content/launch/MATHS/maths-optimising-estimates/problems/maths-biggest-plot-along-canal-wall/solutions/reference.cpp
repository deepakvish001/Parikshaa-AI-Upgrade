#include <bits/stdc++.h>
using namespace std;

// p: price a metre of the long fence, q: of each short side. Return {area, x}.
pair<long long, long long> bestPlot(long long money, long long p, long long q) {
    long long side = 2 * q, middle = money / (2 * p);
    long long low = max(1LL, middle - side - 2);
    long long high = money < side ? 0 : min((money - side) / p, middle + side + 2);
    long long best = 0, at = 0;
    for (long long x = low; x <= high; x++) {
        long long area = x * ((money - p * x) / side);
        if (area > best) {  // viz: try
            best = area;
            at = x;
        }
    }
    return {best, at};
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int t;
    cin >> t;
    while (t--) {
        long long money, p, q;
        cin >> money >> p >> q;
        auto [area, x] = bestPlot(money, p, q);
        cout << area << ' ' << x << '\n';
    }
    return 0;
}
