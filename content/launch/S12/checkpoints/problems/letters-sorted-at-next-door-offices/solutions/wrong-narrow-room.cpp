#include <bits/stdc++.h>
using namespace std;

static bool enough(long long t, int n, const vector<long long>& x, const vector<long long>& w) {
    long long left = 0, here = x[0];
    for (int j = 0; j < n; j++) {
        long long room = (int)((int)w[j] * (unsigned)t) - left;
        if (room < 0) return false;
        long long used = std::min(room, here);
        left = here - used;
        here = j + 1 < n ? x[j + 1] - std::min(room - used, x[j + 1]) : 0;
    }
    return left == 0;
}

long long leastMinutes(int n, const vector<long long>& x, const vector<long long>& w) {
    long long lo = 0, hi = accumulate(x.begin(), x.end(), 0LL);
    if (!enough(hi, n, x, w)) return -1;
    while (lo < hi) {
        long long mid = (lo + hi) / 2;
        if (enough(mid, n, x, w)) {
            hi = mid;  // viz: try
        } else {
            lo = mid + 1;  // viz: more
        }
    }
    return lo;
}

int main() {
    int n;
    cin >> n;
    vector<long long> x(n), w(n);
    for (auto& v : x) cin >> v;
    for (auto& v : w) cin >> v;
    cout << leastMinutes(n, x, w) << '\n';
    return 0;
}
