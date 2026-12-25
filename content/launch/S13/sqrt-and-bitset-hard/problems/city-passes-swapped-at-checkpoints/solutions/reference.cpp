#include <bits/stdc++.h>
using namespace std;

// gates[i] = {a, b, c} of checkpoint i + 1. An event is {1, i, a, b, c} or {2, l, r, x, 0}.
// Return {last pass, stops} for every event of type 2.
vector<pair<int, int>> passTrips(int n, int k, vector<array<int, 3>> gates, const vector<array<int, 5>>& events) {
    const int SIZE = 128, UNIT = 1024;
    int blocks = n / SIZE + 1;
    vector<vector<int>> table(blocks, vector<int>(k + 1));
    vector<char> ready(blocks, 0);
    auto build = [&](int block) {
        vector<int>& t = table[block];
        for (int x = 0; x <= k; x++) t[x] = x;
        for (int i = min(n, (block + 1) * SIZE) - 1; i >= block * SIZE; i--) {
            auto [a, b, c] = gates[i];
            int value = t[c] + UNIT;
            fill(t.begin() + a, t.begin() + b + 1, value);
        }
        ready[block] = 1;
    };
    vector<pair<int, int>> answers;
    for (auto& e : events) {
        if (e[0] == 1) {
            gates[e[1] - 1] = {e[2], e[3], e[4]};
            ready[(e[1] - 1) / SIZE] = 0;
            continue;
        }
        int i = e[1] - 1, r = e[2], x = e[3], stops = 0;
        while (i < r) {
            if (i % SIZE == 0 && i + SIZE <= r) {
                int block = i / SIZE;
                if (!ready[block]) build(block);
                int value = table[block][x];
                x = value % UNIT;
                stops += value / UNIT;
                i += SIZE;
                continue;
            }
            auto [a, b, c] = gates[i];
            if (a <= x && x <= b) {
                stops++;
                x = c;  // viz: stop
            }
            i++;
        }
        answers.push_back({x, stops});
    }
    return answers;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, k, q;
    cin >> n >> k >> q;
    vector<array<int, 3>> gates(n);
    for (auto& g : gates) cin >> g[0] >> g[1] >> g[2];
    vector<array<int, 5>> events(q);
    for (auto& e : events) {
        cin >> e[0] >> e[1] >> e[2] >> e[3];
        e[4] = 0;
        if (e[0] == 1) cin >> e[4];
    }
    for (auto [x, stops] : passTrips(n, k, gates, events)) cout << x << ' ' << stops << '\n';
    return 0;
}
