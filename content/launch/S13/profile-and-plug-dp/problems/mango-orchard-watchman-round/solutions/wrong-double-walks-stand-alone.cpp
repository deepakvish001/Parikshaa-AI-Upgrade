#include <bits/stdc++.h>
using namespace std;

const int P = 1000000007;
// One table of borders: open addressing with the list of the used places.
struct Table {
    static const int SIZE = 1 << 15;
    vector<int> key, ways, used;
    vector<long long> cost;
    Table() : key(SIZE, -1), ways(SIZE), cost(SIZE) {}
    void clear() {
        for (int at : used) key[at] = -1;
        used.clear();
    }
    void add(int k, long long total, int plans) {
        int at = (int)((unsigned)k * 2654435769u >> 17);
        while (key[at] != -1 && key[at] != k) at = (at + 1) & (SIZE - 1);
        if (key[at] == -1) {
            key[at] = k;
            cost[at] = total;
            ways[at] = plans;
            used.push_back(at);
        } else if (total < cost[at]) {
            cost[at] = total;
            ways[at] = plans;
        } else if (total == cost[at]) {
            ways[at] = (ways[at] + plans) % P;
        }
    }
};

// Return {cost, plans}, or {-1, 0} when no round exists.
pair<long long, int> watchmanRound(int r, int c, const vector<string>& field,
                                   const vector<vector<long long>>& across,
                                   const vector<vector<long long>>& down) {
    int huts = 0, last_hut = 0;
    for (int i = 0; i < r * c; i++) {
        if (field[i / c][i % c] == '*') {
            huts++;
            last_hut = i;
        }
    }
    if (huts == 1) return {0, 1};
    // A border has c + 1 cut lanes of 4 bits: below each column, and to the right of the last crossing.
    // Code of a cut lane: 0 = not used, else 2 * group + (walks - 1), groups are 1, 2, ...
    long long best = -1;
    int plans = 0;
    Table cur, nxt;
    cur.add(0, 0, 1);
    for (int i = 0; i < r; i++) {
        for (int j = 0; j < c; j++) {
            nxt.clear();
            bool water = field[i][j] == '#', hut = field[i][j] == '*';
            int max_down = (!water && i + 1 < r && field[i + 1][j] != '#') ? 2 : 0;
            int max_right = (!water && j + 1 < c && field[i][j + 1] != '#') ? 2 : 0;
            for (int at : cur.used) {
                int border = cur.key[at];
                int rest[6];
                for (int t = 0; t <= c; t++) rest[t] = border >> (4 * t) & 15;
                int up = rest[j], left = rest[c];
                rest[j] = rest[c] = 0;
                int came = (up ? (up & 1) + 1 : 0) + (left ? (left & 1) + 1 : 0);
                int group = up ? up >> 1 : left ? left >> 1 : 7;
                if (up && left) {
                    for (int t = 0; t <= c; t++) {
                        if (rest[t] && rest[t] >> 1 == left >> 1) rest[t] = group * 2 + (rest[t] & 1);
                    }
                }
                bool more = false, any = false;
                for (int t = 0; t <= c; t++) {
                    if (rest[t]) any = true;
                    if (rest[t] >> 1 == group) more = true;
                }
                for (int below = 0; below <= max_down; below++) {
                    for (int right = 0; right <= max_right; right++) {
                        int sum = came + below + right;
                        if (sum % 2 || (hut && sum == 0)) continue;
                        if (sum == 6 && (below == 1 || right == 1)) continue;
                        long long total = cur.cost[at];
                        if (below) total += below * down[i][j];
                        if (right) total += right * across[i][j];
                        if (came && !below && !right && !more) {
                            // the group is closed: fine only when nothing else is open
                            if (any || i * c + j < last_hut) continue;
                            if (best < 0 || total < best) {
                                best = total;
                                plans = cur.ways[at];
                            } else if (total == best) {
                                plans = (plans + cur.ways[at]) % P;
                            }
                            continue;
                        }
                        int b[6];
                        for (int t = 0; t <= c; t++) b[t] = rest[t];
                        if (below) b[j] = group * 2 + below - 1;
                        if (right) b[c] = group * 2 + right - 1;
                        int name[8] = {0}, names = 0, to = 0;
                        for (int t = 0; t <= c; t++) {
                            if (!b[t]) continue;
                            int& g = name[b[t] >> 1];
                            if (!g) g = ++names;
                            to |= (g * 2 + (b[t] & 1)) << (4 * t);
                        }
                        nxt.add(to, total, cur.ways[at]);
                    }
                }
            }
            swap(cur, nxt);  // viz: cross
        }
    }
    return {best, plans};
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int r, c;
    cin >> r >> c;
    vector<string> field(r);
    for (auto& row : field) cin >> row;
    vector<vector<long long>> across(r, vector<long long>(c - 1)), down(r - 1, vector<long long>(c));
    for (auto& row : across) for (auto& x : row) cin >> x;
    for (auto& row : down) for (auto& x : row) cin >> x;
    auto [cost, plans] = watchmanRound(r, c, field, across, down);
    if (cost < 0) cout << -1 << '\n';
    else cout << cost << ' ' << plans << '\n';
    return 0;
}
