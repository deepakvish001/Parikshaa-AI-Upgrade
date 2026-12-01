#include <bits/stdc++.h>
using namespace std;

const long long LIMIT = 1000000LL;  // 10^6 cubed is 10^18, the largest |x|

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int q;
    cin >> q;
    string out;
    for (int k = 0; k < q; k++) {
        long long x;
        cin >> x;
        long long s = x < 0 ? -x : x;  // (-r)^3 = -(r^3): search the root of |x|, put the sign back
        // Find the first r with r * r * r >= s.
        // Invariant: every r < lo has r^3 < s, every r >= hi has r^3 >= s.
        // hi = min(s, 10^6) already has hi^3 >= s, and it keeps mid^3 at most 10^18.
        long long lo = 0, hi = std::min(s, LIMIT);
        while (lo < hi) {
            long long mid = lo + (hi - lo) / 2;  // viz: probe
            if (mid * mid * mid >= s) hi = mid;
            else lo = mid + 1;
        }
        long long r = lo;
        string ans;
        if (r * r * r == s) ans = to_string(x < 0 ? -r : r);
        else ans = "NO";
        out += ans;  // viz: answer
        out += '\n';
    }
    cout << out;
    return 0;
}
