#include <bits/stdc++.h>
using namespace std;

// pair i joins accounts u[i] and v[i]. Return the number of ways to direct all pairs.
long long countWays(int n, int s, int t, const vector<int>& u, const vector<int>& v) {
    vector<int> near(n, 0);
    for (size_t i = 0; i < u.size(); i++) {
        near[u[i] - 1] |= 1 << (v[i] - 1);
        near[v[i] - 1] |= 1 << (u[i] - 1);
    }
    int size = 1 << n;
    vector<int> reach(size, 0), sign(size, 0);
    sign[0] = -1;
    for (int mask = 1; mask < size; mask++) {
        int x = __builtin_ctz(mask), rest = mask & (mask - 1);
        reach[mask] = reach[rest] | near[x];
        if (sign[rest] && !(near[x] & rest)) sign[mask] = -sign[rest];
    }
    int start = 1 << (s - 1), end = 1 << (t - 1), full = size - 1;
    vector<long long> ways(size, 0);
    ways[start] = 1;
    for (int group = 1; group < size; group++) {
        if (!(group & start) || group == start) continue;
        int free = group ^ start;
        long long total = 0;
        for (int sinks = free; sinks; sinks = (sinks - 1) & free)
            if (sign[sinks] && !(sinks & ~reach[group ^ sinks])) total += sign[sinks] * ways[group ^ sinks];
        ways[group] = total;  // viz: group
    }
    long long answer = 0;
    int others = full ^ start ^ end;
    for (int extra = others;; extra = (extra - 1) & others) {
        int sinks = extra | end, rest = full ^ sinks;
        if (sign[sinks] && !(sinks & ~reach[rest])) answer += sign[sinks] * ways[rest];
        if (extra == 0) break;
    }
    return (int)answer;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m, s, t;
    cin >> n >> m >> s >> t;
    vector<int> u(m), v(m);
    for (int i = 0; i < m; i++) cin >> u[i] >> v[i];
    cout << countWays(n, s, t, u, v) << '\n';
    return 0;
}
