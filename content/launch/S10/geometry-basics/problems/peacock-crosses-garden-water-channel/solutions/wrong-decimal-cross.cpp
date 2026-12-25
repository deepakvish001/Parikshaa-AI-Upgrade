#include <bits/stdc++.h>
using namespace std;

// A-B is the channel, (x[i], y[i]) the walk. Return the number of side changes.
int countCrossings(long long ax, long long ay, long long bx, long long by, const vector<long long>& x, const vector<long long>& y) {
    long long dx = bx - ax, dy = by - ay;
    int total = 0, last = 0;
    for (size_t i = 0; i < x.size(); i++) {
        double c = (double)dx * (double)(y[i] - ay) - (double)dy * (double)(x[i] - ax);
        int side = (c > 0) - (c < 0);
        if (side != 0) {
            if (last * side < 0) total++;
            last = side;  // viz: step
        }
    }
    return total;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    long long ax, ay, bx, by;
    int n;
    cin >> ax >> ay >> bx >> by >> n;
    vector<long long> x(n), y(n);
    for (int i = 0; i < n; i++) cin >> x[i] >> y[i];
    cout << countCrossings(ax, ay, bx, by, x, y) << '\n';
    return 0;
}
