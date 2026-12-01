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
        // The course template, "last true" form: the largest r in [lo, hi] with r * r <= x.
        // The answer is never above min(x, 10^9), and that bound keeps mid * mid at most 10^18.
        long long lo = 0, hi = std::min(x, LIMIT), r = 0;  // r = 0 always fits
        while (lo <= hi) {
            long long mid = lo + (hi - lo) / 2;  // viz: probe
            if (mid * mid <= x) { r = mid; lo = mid + 1; }  // mid fits; a bigger side can only be right
            else hi = mid - 1;
        }
        out += to_string(r);  // viz: answer
        out += '\n';
    }
    cout << out;
    return 0;
}
