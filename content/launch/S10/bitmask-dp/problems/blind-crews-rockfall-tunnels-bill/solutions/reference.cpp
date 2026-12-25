#include <bits/stdc++.h>
using namespace std;

double cheapestClearing(int n, const vector<pair<int, vector<int>>>& crews) {
    int full = (1 << n) - 1, covered = 0;
    vector<pair<double, int>> lists;
    for (const auto& [fee, tunnels] : crews) {
        int mask = 0;
        for (int t : tunnels) mask |= 1 << (t - 1);
        covered |= mask;
        lists.push_back({(double)fee * tunnels.size(), mask});
    }
    if (covered != full) return -1;
    vector<double> expect(full + 1, 0);
    for (int done = full - 1; done >= 0; done--) {
        double best = 1e18;
        for (auto [cost, mask] : lists) {
            int rest = mask & ~done;
            if (!rest) continue;
            double total = cost;
            int fresh = __builtin_popcount(rest);
            for (; rest; rest &= rest - 1) total += expect[done | (rest & -rest)];
            double value = total / fresh;  // viz: crew
            best = min(best, value);
        }
        expect[done] = best;
    }
    return expect[0];
}

int main() {
    int n, m;
    cin >> n >> m;
    vector<pair<int, vector<int>>> crews(m);
    for (auto& [fee, tunnels] : crews) {
        int s;
        cin >> fee >> s;
        tunnels.resize(s);
        for (int& t : tunnels) cin >> t;
    }
    double answer = cheapestClearing(n, crews);
    if (answer < 0) printf("-1\n");
    else printf("%.9f\n", answer);
    return 0;
}
