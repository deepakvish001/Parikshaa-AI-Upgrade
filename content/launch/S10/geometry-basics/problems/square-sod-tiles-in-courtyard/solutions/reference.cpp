#include <bits/stdc++.h>
using namespace std;

long long down(long long a, long long b) {  // b > 0
    return a >= 0 ? a / b : -((-a + b - 1) / b);
}

// Corner i is at (x[i], y[i]). Return the number of squares.
long long countSquares(vector<long long> x, vector<long long> y) {
    int n = x.size();
    long long area = 0;
    for (int i = 0; i < n; i++) area += x[(i + n - 1) % n] * y[i] - y[(i + n - 1) % n] * x[i];
    if (area < 0) {
        reverse(x.begin(), x.end());
        reverse(y.begin(), y.end());
    }
    long long left = *min_element(x.begin(), x.end());
    long long width = *max_element(x.begin(), x.end()) - left;
    vector<long long> low(width + 1), high(width + 1);
    for (int i = 0; i < n; i++) {
        long long ax = x[(i + n - 1) % n], ay = y[(i + n - 1) % n], bx = x[i], by = y[i];
        if (bx > ax) {
            for (long long a = ax; a <= bx; a++) low[a - left] = -down(-(ay * (bx - ax) + (by - ay) * (a - ax)), bx - ax);
        } else if (bx < ax) {
            for (long long a = bx; a <= ax; a++) high[a - left] = down(by * (ax - bx) + (ay - by) * (a - bx), ax - bx);
        }
    }
    long long total = 0;
    for (int a = 0; a < width; a++) {
        total += max(0LL, min(high[a], high[a + 1]) - max(low[a], low[a + 1]));  // viz: strip
    }
    return total;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<long long> x(n), y(n);
    for (int i = 0; i < n; i++) cin >> x[i] >> y[i];
    cout << countSquares(x, y) << '\n';
    return 0;
}
