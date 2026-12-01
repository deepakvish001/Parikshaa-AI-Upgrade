#include <bits/stdc++.h>
using namespace std;

const long long LIMIT = 1000000000LL;  // 10^9 * 10^9 = 10^18, the largest x

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int q;
    cin >> q;
    string out;
    for (int k = 0; k < q; k++) {
        long long x;
        cin >> x;
        // Find the first r whose square is bigger than x; the answer is the r just before it.
        // Invariant: every r < lo has r * r <= x, every r >= hi has r * r > x.
        // hi = min(x, 10^9) + 1 is surely too big, and it keeps mid * mid at most 10^18.
        long long lo = 0, hi = std::min(x, LIMIT) + 1;
        while (lo < hi) {
            long long mid = lo + (hi - lo) / 2;  // viz: probe
            if (mid * mid > x) hi = mid;
            else lo = mid + 1;
        }
        long long r = lo - 1;
        out += to_string(r);  // viz: answer
        out += '\n';
    }
    cout << out;
    return 0;
}
