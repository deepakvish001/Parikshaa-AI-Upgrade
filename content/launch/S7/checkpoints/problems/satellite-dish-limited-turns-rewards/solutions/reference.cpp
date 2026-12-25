#include <bits/stdc++.h>
using namespace std;

long long mostData(int k, const vector<vector<long long>>& g) {
    const long long none = -1000000000000000000LL;
    vector<array<long long, 3>> cur(k + 1, {none, none, none});
    cur[0][0] = 0;
    for (const auto& hour : g) {
        vector<array<long long, 3>> later(k + 1, {none, none, none});
        for (int used = 0; used <= k; used++)
            for (int p = 0; p < 3; p++)
                for (int q = 0; q < 3; q++) {
                    int before = used - abs(p - q);
                    if (before >= 0) later[used][p] = max(later[used][p], cur[before][q] + hour[p]);
                }
        cur = later;  // viz: hour
    }
    long long best = none;
    for (auto& row : cur)
        for (long long v : row) best = max(best, v);
    return best;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, k;
    cin >> n >> k;
    vector<vector<long long>> g(n, vector<long long>(3));
    for (auto& row : g)
        for (auto& v : row) cin >> v;
    cout << mostData(k, g) << '\n';
    return 0;
}
