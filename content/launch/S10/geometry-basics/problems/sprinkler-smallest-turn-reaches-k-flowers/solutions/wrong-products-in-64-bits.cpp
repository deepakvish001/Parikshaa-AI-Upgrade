#include <bits/stdc++.h>
using namespace std;

// is the direction (ax, ay) before (bx, by)? -1 yes, 1 after, 0 same
int compare(long long ax, long long ay, long long bx, long long by) {
    int ha = ay > 0 || (ay == 0 && ax > 0) ? 0 : 1;
    int hb = by > 0 || (by == 0 && bx > 0) ? 0 : 1;
    if (ha != hb) return ha - hb;
    long long c = (long long)((unsigned long long)ax * (unsigned long long)by - (unsigned long long)ay * (unsigned long long)bx);
    return (c < 0) - (c > 0);
}

// Plant i + 1 is at (x[i], y[i]). Return the number of the best first plant.
int bestFlower(int k, const vector<long long>& x, const vector<long long>& y) {
    int n = x.size();
    vector<int> order(n);
    for (int i = 0; i < n; i++) order[i] = i;
    sort(order.begin(), order.end(), [&](int i, int j) {
        int c = compare(x[i], y[i], x[j], y[j]);
        return c != 0 ? c < 0 : i < j;
    });
    long long bd = 0, bc = 0;
    int answer = 0;
    for (int p = 0; p < n; p++) {
        int i = order[p];
        if (p > 0 && compare(x[order[p - 1]], y[order[p - 1]], x[i], y[i]) == 0) continue;
        int j = order[(p + k - 1) % n];
        long long d = x[i] * x[j] + y[i] * y[j], c = x[i] * y[j] - y[i] * x[j];
        int way = answer == 0 ? -1 : compare(d, c, bd, bc);
        if (way < 0 || (way == 0 && i + 1 < answer)) {
            bd = d;
            bc = c;
            answer = i + 1;
        }
        int width = p + answer;  // viz: window
        (void)width;
    }
    return answer;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, k;
    cin >> n >> k;
    vector<long long> x(n), y(n);
    for (int i = 0; i < n; i++) cin >> x[i] >> y[i];
    cout << bestFlower(k, x, y) << '\n';
    return 0;
}
