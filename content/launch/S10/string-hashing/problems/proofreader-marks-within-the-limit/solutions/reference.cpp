#include <bits/stdc++.h>
using namespace std;

typedef unsigned long long u64;
const u64 MOD = (1ULL << 61) - 1;
u64 mulm(u64 a, u64 b) {
    __uint128_t p = (__uint128_t)a * b;
    u64 r = (u64)(p >> 61) + (u64)(p & MOD);
    return r >= MOD ? r - MOD : r;
}
int fewestMarks(const string& s, const string& t, int k) {
    int n = s.size(), m = t.size(), goal = n - m;
    if (std::abs(goal) > k) return -1;
    int top = std::max(n, m);
    vector<u64> pw(top + 1, 1), hs(n + 1, 0), ht(m + 1, 0);
    for (int i = 0; i < top; i++) pw[i + 1] = mulm(pw[i], 131542391);
    for (int i = 0; i < n; i++) hs[i + 1] = (mulm(hs[i], 131542391) + s[i]) % MOD;
    for (int i = 0; i < m; i++) ht[i + 1] = (mulm(ht[i], 131542391) + t[i]) % MOD;
    auto slide = [&](int x, int y) {
        int lo = 0, hi = std::min(n - x, m - y);
        while (lo < hi) {
            int mid = (lo + hi + 1) / 2;
            u64 a = (hs[x + mid] + MOD - mulm(hs[x], pw[mid])) % MOD;
            u64 b = (ht[y + mid] + MOD - mulm(ht[y], pw[mid])) % MOD;
            if (a == b) lo = mid;
            else hi = mid - 1;
        }
        return x + lo;
    };
    const int none = -1000000000, mid = k + 2;
    vector<int> last(2 * k + 5, none), now(2 * k + 5, none);
    last[mid] = slide(0, 0);
    if (goal == 0 && last[mid] == n) return 0;
    for (int e = 1; e <= k; e++) {
        for (int d = -e; d <= e; d++) {
            if (d < -m || d > n) continue;
            int here = last[mid + d];
            int x = std::max({here + 1, last[mid + d - 1] + 1, last[mid + d + 1]});
            if (here >= 0) {
                int y = here - d;
                if (here + 1 < n && y + 1 < m && s[here] == t[y + 1] && s[here + 1] == t[y]) x = std::max(x, here + 2);
            }
            x = std::min({x, n, m + d});
            if (x < 0 || x < d) continue;
            now[mid + d] = slide(x, x - d);  // viz: reach
        }
        last = now;
        if (last[mid + goal] == n) {
            return e;  // viz: done
        }
    }
    return -1;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int k;
    string s, t;
    cin >> k >> s >> t;
    cout << fewestMarks(s, t, k) << '\n';
    return 0;
}
