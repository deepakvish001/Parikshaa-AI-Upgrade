#include <bits/stdc++.h>
using namespace std;

// cabs = {x1, y1, x2, y2}; rides[i] = {px, py, dx, dy, E, L, f}.
long long twoCabFare(const array<int, 4>& cabs, const vector<array<int, 7>>& rides) {
    int n = rides.size(), full = (1 << n) - 1;
    const int far = 1000000000;
    vector<int> len(n);
    for (int i = 0; i < n; i++) len[i] = abs(rides[i][0] - rides[i][2]) + abs(rides[i][1] - rides[i][3]);
    vector<long long> fare(full + 1, 0);
    for (int mask = 1; mask <= full; mask++) fare[mask] = fare[mask & (mask - 1)] + rides[__builtin_ctz(mask)][6];
    auto setsOf = [&](int x, int y) {
        vector<long long> value(full + 1, 0);
        vector<int> fin((full + 1) * n, far);
        for (int i = 0; i < n; i++) {
            int arrive = abs(x - rides[i][0]) + abs(y - rides[i][1]);
            if (arrive <= rides[i][5]) fin[(1 << i) * n + i] = max(arrive, rides[i][4]) + len[i];
        }
        for (int mask = 1; mask <= full; mask++)
            for (int i = 0; i < n; i++) {
                int time = fin[mask * n + i];
                if (time == far) continue;
                value[mask] = fare[mask];
                for (int j = 0; j < n; j++) {
                    if (mask >> j & 1) continue;
                    int arrive = time + abs(rides[i][2] - rides[j][0]) + abs(rides[i][3] - rides[j][1]);
                    if (arrive > rides[j][5]) continue;
                    int& to = fin[(mask | 1 << j) * n + j];
                    to = min(to, max(arrive, rides[j][4]) + len[j]);
                }
            }
        return value;
    };
    vector<long long> one = setsOf(cabs[0], cabs[1]), two = setsOf(cabs[2], cabs[3]);
    for (int bit = 0; bit < n; bit++)
        for (int mask = 0; mask <= full; mask++)
            if (mask >> bit & 1) two[mask] = max(two[mask], two[mask ^ (1 << bit)]);
    long long best = 0;
    for (int mask = 0; mask <= full; mask++) {
        long long total = one[mask] + two[full ^ mask];  // viz: pair
        best = max(best, total);
    }
    return best;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    array<int, 4> cabs;
    for (int& v : cabs) cin >> v;
    vector<array<int, 7>> rides(n);
    for (auto& r : rides)
        for (int& v : r) cin >> v;
    cout << twoCabFare(cabs, rides) << '\n';
    return 0;
}
