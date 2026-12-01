#include <bits/stdc++.h>
using namespace std;

struct Group {
    int c, a, b;
};

// Difference array over the stretches 0..L-1 (stretch s runs from stop s to stop s + 1).
// A group rides on stretches a..b-1: +c at a, -c at b. Loads reach 4 * 10^9: long long.
// Returns {largest load, first stretch with it, number of stretches with it}.
tuple<long long, int, int> peakLoad(const vector<Group>& groups, int L) {
    vector<long long> diff(L + 1, 0);
    for (const auto& g : groups) {
        diff[g.a] += g.c;
        diff[g.b] -= g.c;
    }
    long long load = 0, best = -1;
    int first = -1, times = 0;
    for (int s = 0; s < L; s++) {
        load += diff[s];  // viz: stretch
        if (load > best) {
            best = load; first = s; times = 1;
        } else if (load == best) {
            times++;
        }
    }
    return {best, first, times};
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, L;
    cin >> n >> L;
    vector<Group> groups(n);
    for (auto& g : groups) cin >> g.c >> g.a >> g.b;
    auto [best, first, times] = peakLoad(groups, L);
    cout << best << ' ' << first << ' ' << times << '\n';
    return 0;
}
