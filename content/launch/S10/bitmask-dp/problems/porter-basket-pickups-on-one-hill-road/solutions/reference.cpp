#include <bits/stdc++.h>
using namespace std;

// loads[i] = {a, b, w}. Return the smallest time.
long long fastestTrip(long long cap, long long start, long long up, long long down, const vector<array<long long, 3>>& loads) {
    int k = loads.size();
    vector<long long> place{start};
    for (auto& load : loads) {
        place.push_back(load[0]);
        place.push_back(load[1]);
    }
    int m = place.size();
    vector<int> power(k + 1, 1);
    for (int i = 0; i < k; i++) power[i + 1] = power[i] * 3;
    vector<long long> dp((size_t)power[k] * m, -1);
    dp[0] = 0;
    for (int code = 0; code < power[k]; code++) {
        long long weight = 0;
        for (int i = 0; i < k; i++)
            if (code / power[i] % 3 == 1) weight += loads[i][2];  // viz: state
        for (int at = 0; at < m; at++) {
            long long time = dp[code * m + at];
            if (time < 0) continue;
            for (int i = 0; i < k; i++) {
                int d = code / power[i] % 3;
                if (d == 2 || (d == 0 && weight + loads[i][2] > cap)) continue;
                int to = 2 * i + 1 + d;
                long long step = place[to] > place[at] ? (place[to] - place[at]) * up : (place[at] - place[to]) * down;
                long long& slot = dp[(code + power[i]) * m + to];
                if (slot < 0 || time + step < slot) slot = time + step;
            }
        }
    }
    long long best = -1;
    for (int at = 0; at < m; at++) {
        long long time = dp[(power[k] - 1) * m + at];
        if (time >= 0 && (best < 0 || time < best)) best = time;
    }
    return best;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int k;
    long long cap, start, up, down;
    cin >> k >> cap >> start >> up >> down;
    vector<array<long long, 3>> loads(k);
    for (auto& load : loads) cin >> load[0] >> load[1] >> load[2];
    cout << fastestTrip(cap, start, up, down, loads) << '\n';
    return 0;
}
