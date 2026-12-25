#include <bits/stdc++.h>
using namespace std;

// Return m + 1 pairs {best value, number of passes}.
vector<pair<long long, int>> bestPasses(int m, const vector<int>& zones, const vector<int>& fare) {
    int size = 1 << m;
    vector<long long> none(size, 0), one(size, 0);
    for (size_t i = 0; i < zones.size(); i++) none[zones[i]] += fare[i];
    for (int bit = 1; bit < size; bit *= 2)
        for (int s = 0; s < size; s++)
            if (!(s & bit)) {
                int t = s | bit;
                one[t] += one[s];
                one[s] += none[t];
                none[t] += none[s];
            }
    vector<pair<long long, int>> res(m + 1, {-1, 0});
    for (int chosen = 0; chosen < size; chosen++) {
        int d = __builtin_popcount(chosen);
        long long value = 0;
        for (size_t i = 0; i < zones.size(); i++) {
            int out = zones[i] & ~chosen;
            if (!(out & (out - 1))) value += fare[i];
        }
        if (value > res[d].first) res[d] = {value, 0};
        if (value == res[d].first) res[d].second++;  // viz: pass
    }
    return res;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int m, n;
    cin >> m >> n;
    vector<int> zones(n), fare(n);
    for (int i = 0; i < n; i++) cin >> zones[i] >> fare[i];
    for (auto& [value, ways] : bestPasses(m, zones, fare)) cout << value << ' ' << ways << '\n';
    return 0;
}
