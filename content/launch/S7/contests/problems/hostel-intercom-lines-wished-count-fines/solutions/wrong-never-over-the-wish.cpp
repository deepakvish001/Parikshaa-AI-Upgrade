#include <bits/stdc++.h>
using namespace std;

struct Corridor { int u, v; long long w; };

// want[i] and fine[i] are for rooms 1..n (index 0 is unused).
long long cheapestLines(int n, const vector<long long>& want, const vector<long long>& fine, const vector<Corridor>& corridors) {
    vector<vector<pair<int, long long>>> near(n + 1);
    for (const Corridor& c : corridors) {
        near[c.u].push_back({c.v, c.w});
        near[c.v].push_back({c.u, c.w});
    }
    vector<int> parent(n + 1, 0), order = {1};
    vector<long long> costUp(n + 1, 0), base(n + 1, 0);
    for (size_t h = 0; h < order.size(); h++) {
        int room = order[h];
        for (auto& [other, w] : near[room]) {
            if (other == parent[room]) continue;
            parent[other] = room;
            costUp[other] = w;
            order.push_back(other);
        }
    }
    vector<vector<long long>> changes(n + 1);
    long long result[2] = {0, 0};
    for (int h = n - 1; h >= 0; h--) {
        int room = order[h];
        sort(changes[room].begin(), changes[room].end());
        for (int up = 0; up <= (room > 1 ? 1 : 0); up++) {
            long long running = base[room];
            long long best = running + fine[room] * llabs(up - want[room]);
            long long t = 0;
            for (long long change : changes[room]) {
                if (t + up >= want[room]) break;
                running += change;
                t++;
                best = std::min(best, running + fine[room] * llabs(t + up - want[room]));
            }
            result[up] = best;  // viz: room
        }
        if (room > 1) {
            base[parent[room]] += result[0];
            changes[parent[room]].push_back(result[1] + costUp[room] - result[0]);
        }
    }
    return result[0];
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<long long> want(n + 1, 0), fine(n + 1, 0);
    for (int i = 1; i <= n; i++) cin >> want[i];
    for (int i = 1; i <= n; i++) cin >> fine[i];
    vector<Corridor> corridors(n - 1);
    for (auto& c : corridors) cin >> c.u >> c.v >> c.w;
    cout << cheapestLines(n, want, fine, corridors) << '\n';
    return 0;
}
