#include <bits/stdc++.h>
using namespace std;

static long long spots(long long a, long long b, long long c, long long e) {
    b = -b;
    e = -e;
    if (a > b || c > e) return 0;
    long long evenU = (b >> 1) - ((a - 1) >> 1);
    long long evenV = (e >> 1) - ((c - 1) >> 1);
    return (int)evenU * (int)evenV + (int)(b - a + 1 - evenU) * (int)(e - c + 1 - evenV);
}
// Bird i stands at (x[i], y[i]) and is heard up to distance d[i]. Return the number of good spots.
long long countSpots(int n, const vector<long long>& x, const vector<long long>& y, const vector<long long>& d) {
    vector<array<long long, 4>> side(n);
    for (int i = 0; i < n; i++) {
        long long u = x[i] + y[i], v = x[i] - y[i];
        side[i] = {u - d[i], -(u + d[i]), v - d[i], -(v + d[i])};
    }
    long long first[4], second[4];
    for (int k = 0; k < 4; k++) {
        first[k] = second[k] = LLONG_MIN;
        for (int i = 0; i < n; i++) {
            long long value = side[i][k];
            if (value >= first[k]) {
                second[k] = first[k];
                first[k] = value;
            } else if (value > second[k]) {
                second[k] = value;
            }
        }
    }
    long long every = spots(first[0], first[1], first[2], first[3]);
    long long total = every;
    for (int i = 0; i < n; i++) {
        long long bound[4];
        for (int k = 0; k < 4; k++) bound[k] = side[i][k] == first[k] ? second[k] : first[k];
        total += spots(bound[0], bound[1], bound[2], bound[3]) - every;  // viz: bird
    }
    return total;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<long long> x(n), y(n), d(n);
    for (int i = 0; i < n; i++) cin >> x[i] >> y[i] >> d[i];
    cout << countSpots(n, x, y, d) << '\n';
    return 0;
}
