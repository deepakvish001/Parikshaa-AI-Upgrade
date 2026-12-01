#include <bits/stdc++.h>
using namespace std;

int n;
long long need;
vector<long long> s;

// Greedy: close a part as soon as it reaches x; the tail that never reaches x joins the last part.
// It stops early once it has need parts: more cuts are never required.
long long parts(long long x) {
    long long cnt = 0, cur = 0;
    for (long long v : s) {
        cur += v;
        if (cur >= x) {
            cnt++;
            cur = 0;
            if (cnt == need) return cnt;
        }
    }
    return cnt;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    long long k;
    cin >> n >> k;
    s.assign(n, 0);
    long long total = 0;
    for (auto &v : s) {
        cin >> v;
        total += v;
    }
    need = k + 1;
    long long lo = 1, hi = total / need, ans = 1;
    while (lo <= hi) {
        long long mid = lo + (hi - lo) / 2;
        long long c = parts(mid);
        if (c >= need) {
            ans = mid;   // viz: yes
            lo = mid + 1;
        } else {
            hi = mid - 1;   // viz: no
        }
    }
    cout << ans << '\n';
    return 0;
}
