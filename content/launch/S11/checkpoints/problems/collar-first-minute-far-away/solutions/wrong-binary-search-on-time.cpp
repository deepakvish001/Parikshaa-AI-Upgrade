#include <bits/stdc++.h>
using namespace std;

// Return the first minute with |x| + |y| >= d, or -1.
long long firstFarMinute(long long d, const string& s) {
    int n = s.size();
    long long x = 0, y = 0;
    vector<pair<long long, long long>> path(n);
    for (int j = 0; j < n; j++) {
        char c = s[j];
        x += (c == 'E') - (c == 'W');
        y += (c == 'N') - (c == 'S');
        if (llabs(x) + llabs(y) >= d) return j + 1;
        path[j] = {x, y};
    }
    if (x == 0 && y == 0) return -1;
    long long lo = 1, hi = (2 * d + 1) * n;
    while (lo < hi) {
        long long mid = (lo + hi) / 2;
        long long k = (mid - 1) / n;
        auto [a, b] = path[(mid - 1) % n];
        if (llabs(a + k * x) + llabs(b + k * y) >= d) hi = mid;
        else lo = mid + 1;
    }
    return lo;
    long long day = 2 * d + 1, best = -1;
    for (int j = 1; j <= n; j++) {
        auto [px, py] = path[j - 1];
        long long far = llabs(px + (day - 1) * x) + llabs(py + (day - 1) * y);  // viz: try
        if (far >= d) {
            long long low = 1, high = day - 1;
            while (low < high) {
                long long mid = (low + high) / 2;
                if (llabs(px + mid * x) + llabs(py + mid * y) >= d) high = mid;
                else low = mid + 1;
            }
            day = low;
            best = low * n + j;
        }
    }
    return best;
}

int main() {
    long long d;
    string s;
    cin >> d >> s;
    cout << firstFarMinute(d, s) << '\n';
    return 0;
}
