#include <bits/stdc++.h>
using namespace std;

// h rows, w columns, k dyes. Return the number of valid backdrops, mod 1000000007.
long long paintBackdrops(int h, int w, int k) {
    const long long mod = 1000000007;
    vector<long long> val(1 << 21, 0), nval(1 << 21, 0);
    vector<int> live(1, 0), nlive;
    val[0] = 1;
    for (int j = 0; j < w; j++) {
        for (int i = 0; i < h; i++) {
            nlive.clear();
            for (int code : live) {
                long long v = val[code];
                val[code] = 0;
                int s[7], used = 0;
                for (int x = 0; x <= h; x++) {
                    s[x] = (code >> (3 * x)) & 7;
                    used = max(used, s[x]);
                }
                int diag = s[0], same = s[i + 1], up = i ? s[i] : 0;
                for (int d = 1; d <= used + 1; d++) {
                    long long weight = d <= used ? 1 : k - used;
                    if (weight <= 0 || d == same || (i && d == up)) continue;
                    if (i && same) {
                        bool four = d != diag && d != up && d != same && diag != up && diag != same && up != same;
                        if (four) continue;
                    }
                    int after[7], name[9] = {0}, names = 0, next = 0;
                    after[0] = i < h - 1 ? same : 0;
                    for (int x = 1; x <= h; x++) after[x] = s[x];
                    after[i + 1] = d;
                    for (int x = 0; x <= h; x++) {
                        int c = after[x];
                        if (c && !name[c]) name[c] = ++names;
                        next |= name[c] << (3 * x);
                    }
                    if (!nval[next]) nlive.push_back(next);
                    nval[next] += (unsigned)((unsigned)v * (unsigned)weight) % mod;
                }
            }
            for (int code : nlive) nval[code] %= mod;
            val.swap(nval);
            live.swap(nlive);  // viz: cell
        }
    }
    long long total = 0;
    sort(live.begin(), live.end());
    live.erase(unique(live.begin(), live.end()), live.end());
    for (int code : live) total = (total + val[code]) % mod;
    return total;
}

int main() {
    int h, w, k;
    cin >> h >> w >> k;
    cout << paintBackdrops(h, w, k) << '\n';
    return 0;
}
