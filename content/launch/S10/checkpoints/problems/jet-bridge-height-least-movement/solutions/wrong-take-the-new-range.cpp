#include <bits/stdc++.h>
using namespace std;

// low[i], high[i] is the allowed range of aircraft i, in order.
long long leastMovement(const vector<int>& low, const vector<int>& high) {
    int bottom = low[0], top = high[0];
    long long power = 0;
    for (size_t i = 0; i < low.size(); i++) {
        int l = low[i], r = high[i];
        if (l > top) {
            power += l - top;
            bottom = l, top = r;
        } else if (r < bottom) {
            power += bottom - r;
            bottom = l, top = r;
        } else {
            bottom = max(bottom, l), top = min(top, r);  // viz: cut
        }
        long long seen = power;  // viz: air
        (void)seen;
    }
    return power;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<int> low(n), high(n);
    for (int i = 0; i < n; i++) cin >> low[i] >> high[i];
    cout << leastMovement(low, high) << '\n';
    return 0;
}
