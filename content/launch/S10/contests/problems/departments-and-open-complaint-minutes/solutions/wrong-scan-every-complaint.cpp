#include <bits/stdc++.h>
using namespace std;

// d[i]: minutes of department i + 1. complaints: bit masks. Return the smallest total.
long long minOpenMinutes(const vector<int>& d, const vector<int>& complaints) {
    int k = d.size(), m = complaints.size();
    int size = 1 << k;
    vector<int> inside(size, 0);
    for (int need : complaints) inside[need]++;
    for (int bit = 0; bit < k; bit++)
        for (int s = 0; s < size; s++)
            if (s >> bit & 1) inside[s] += inside[s ^ (1 << bit)];
    int full = size - 1;
    vector<long long> best(size, LLONG_MAX);
    best[0] = 0;
    for (int done = 0; done < full; done++) {
        long long value = best[done];  // viz: set
        int closed = m - inside[done];
        int rest = full ^ done;
        for (int left = rest; left; left &= left - 1) {
            int x = __builtin_ctz(left), bit = 1 << x;
            int open = 0;
            for (int need : complaints)
                if ((need & ~done) != 0 && (need & (done | bit)) != 0) open++;
            long long total = value + (long long)d[x] * open;
            if (total < best[done | bit]) best[done | bit] = total;
        }
    }
    return best[full];
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int k, m;
    cin >> k >> m;
    vector<int> d(k), complaints(m, 0);
    for (int& x : d) cin >> x;
    for (int& need : complaints) {
        int c;
        cin >> c;
        while (c--) {
            int x;
            cin >> x;
            need |= 1 << (x - 1);
        }
    }
    cout << minOpenMinutes(d, complaints) << '\n';
    return 0;
}
