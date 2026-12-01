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
        // The course search template on r: r^3 grows with r, so search r in [0, min(s, 10^6)]
        // for r^3 == s exactly. If the root exists, it is in this range; the bound keeps mid^3 <= 10^18.
        long long lo = 0, hi = std::min(s, LIMIT);
        string ans = "NO";
        while (lo <= hi) {
            long long mid = lo + (hi - lo) / 2;  // viz: probe
            long long cube = mid * mid * mid;
            if (cube == s) { ans = to_string(x < 0 ? -mid : mid); break; }  // found: put the sign back
            if (cube < s) lo = mid + 1;
            else hi = mid - 1;
        }
        out += ans;  // viz: answer
        out += '\n';
    }
    cout << out;
    return 0;
}
