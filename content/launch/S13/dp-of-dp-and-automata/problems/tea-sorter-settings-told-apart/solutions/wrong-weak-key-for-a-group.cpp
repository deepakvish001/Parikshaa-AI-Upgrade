#include <bits/stdc++.h>
using namespace std;

// lamp[s] is 0 or 1; go[s][j] is the next setting (all from 0). Return {sum, never}.
pair<long long, long long> tellApart(int n, int m, const vector<int>& lamp, const vector<vector<int>>& go) {
    int side = max(n, 2);
    vector<int> id(side * side, 0), stamp(side * side, 0);
    vector<int> group = lamp;
    vector<long long> together;
    int clock = 0;
    while (true) {
        vector<long long> members(side, 0);
        for (int g : group) members[g]++;
        long long pairs = 0;
        for (long long k : members) pairs += k * (k - 1) / 2;
        if (!together.empty() && together.back() == pairs) break;
        together.push_back(pairs);  // viz: round
        vector<int> fresh = group;
        for (int j = 0; j < m; j++) {
            clock++;
            int used = 0;
            for (int s = 0; s < n; s++) {
                int key = (fresh[s] * 64 + group[go[s][j]]) % (side * side);
                if (stamp[key] != clock) {
                    stamp[key] = clock;
                    id[key] = used++;
                }
                fresh[s] = id[key];
            }
        }
        group = fresh;
    }
    long long never = together.back(), sum = 0;
    for (long long pairs : together) sum += pairs - never;
    return {sum, never};
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m;
    cin >> n >> m;
    vector<int> lamp(n);
    for (int& x : lamp) cin >> x;
    vector<vector<int>> go(n, vector<int>(m));
    for (auto& row : go) for (int& x : row) { cin >> x; x--; }
    auto [sum, never] = tellApart(n, m, lamp, go);
    cout << sum << ' ' << never << '\n';
    return 0;
}
