#include <bits/stdc++.h>
using namespace std;

// ballots[t] holds the dishes of ballot t (0-based). Return the dishes, best first.
vector<int> rankDishes(int n, int m, const vector<int>& voters, const vector<vector<int>>& ballots) {
    unordered_map<int, int> current;
    vector<array<int, 3>> tally(m + 1, {0, 0, 0});
    vector<int> when(m + 1, 0);
    for (int t = 0; t < n; t++) {
        vector<int> old;
        auto it = current.find(voters[t]);
        if (it != current.end()) old = ballots[it->second];
        const vector<int>& fresh = ballots[t];
        map<int, array<int, 3>> before;
        for (int d : old) before[d] = tally[d];
        for (int d : fresh) before[d] = tally[d];
        for (int p = 0; p < (int)old.size(); p++) tally[old[p]][p]--;
        for (int p = 0; p < (int)fresh.size(); p++) tally[fresh[p]][p]++;
        current[voters[t]] = t;  // viz: ballot
        for (const auto& b : before) {
            if (tally[b.first] != b.second) {
                when[b.first] = t + 1;  // viz: stamp
            }
        }
    }
    vector<int> order(m);
    for (int i = 0; i < m; i++) order[i] = i + 1;
    sort(order.begin(), order.end(), [&](int a, int b) {
        if (tally[a] != tally[b]) return tally[a] > tally[b];
        if (when[a] != when[b]) return when[a] < when[b];
        return a < b;
    });
    return order;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m;
    cin >> n >> m;
    vector<int> voters(n);
    vector<vector<int>> ballots(n);
    for (int t = 0; t < n; t++) {
        int c;
        cin >> voters[t] >> c;
        ballots[t].resize(c);
        for (int& d : ballots[t]) cin >> d;
    }
    vector<int> order = rankDishes(n, m, voters, ballots);
    for (int i = 0; i < (int)order.size(); i++) cout << (i ? " " : "") << order[i];
    cout << '\n';
    return 0;
}
