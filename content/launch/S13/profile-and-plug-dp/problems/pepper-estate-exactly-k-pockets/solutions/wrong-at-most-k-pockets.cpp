#include <bits/stdc++.h>
using namespace std;

const long long IMPOSSIBLE = -1000000000000000000LL;

typedef array<long long, 6> Row;  // best profit for 0..5 pockets

// Our own small hash table: a state is 3 bits a plot and one bit for the diagonal plot.
struct Table {
    static const int SIZE = 4096;
    vector<int> slot, keys;
    vector<Row> rows;
    Table() : slot(SIZE, -1) {}
    Row& at(int key) {
        unsigned place = (unsigned)key * 2654435769u >> 20;
        while (slot[place] >= 0 && keys[slot[place]] != key) place = (place + 1) % SIZE;
        if (slot[place] < 0) {
            slot[place] = keys.size();
            keys.push_back(key);
            rows.emplace_back();
            rows.back().fill(IMPOSSIBLE);
        }
        return rows[slot[place]];
    }
    void clear() {
        fill(slot.begin(), slot.end(), -1);
        keys.clear();
        rows.clear();
    }
};

// Number the groups 1, 2, ... in the order of the border. Returns the packed groups and how many there are.
pair<int, int> packed(const int* groups, int c) {
    int name[10], used = 0, key = 0;
    fill(name, name + 10, 0);
    for (int t = 0; t < c; t++) {
        if (groups[t] && !name[groups[t]]) name[groups[t]] = ++used;
        key |= name[groups[t]] << (3 * t);
    }
    return {key, used};
}

// Return the largest profit with exactly k pockets, or IMPOSSIBLE.
long long bestPurchase(int r, int c, int k, const vector<vector<int>>& profit) {
    Table layer, following;
    layer.at(0)[0] = 0;
    long long best = IMPOSSIBLE;
    for (int i = 0; i < r; i++) {
        for (int j = 0; j < c; j++) {
            long long gain = profit[i][j];
            following.clear();
            for (size_t s = 0; s < layer.keys.size(); s++) {
                Row row = layer.rows[s];
                int groups[8], diagonal = layer.keys[s] >> 21 & 1, same = 0;
                for (int t = 0; t < c; t++) groups[t] = layer.keys[s] >> (3 * t) & 7;
                int up = groups[j], left = j > 0 ? groups[j - 1] : 0;
                int before = up > 0 && j < c - 1 ? 1 << 21 : 0;  // the plot above is the next plot's diagonal
                for (int t = 0; t < c; t++) same += groups[t] == up;
                if (up == 0 || same > 1) {
                    groups[j] = 0;
                    Row& to = following.at(packed(groups, c).first | before);
                    for (int p = 0; p <= k; p++) to[p] = max(to[p], row[p]);
                }
                for (int t = 0; t < c; t++)
                    if (groups[t] && (groups[t] == up || groups[t] == left)) groups[t] = 9;
                groups[j] = 9;
                int pocket = up > 0 && up == left && !diagonal;
                auto [key, parts] = packed(groups, c);
                Row& to = following.at(key | before);
                for (int p = 0; p + pocket <= k; p++)
                    if (row[p] != IMPOSSIBLE) to[p + pocket] = max(to[p + pocket], row[p] + gain);
                if (parts == 1) best = max(best, *max_element(to.begin(), to.begin() + k + 1));
            }
            swap(layer, following);  // viz: plot
        }
    }
    return best;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int r, c, k;
    cin >> r >> c >> k;
    vector<vector<int>> profit(r, vector<int>(c));
    for (auto& row : profit)
        for (int& x : row) cin >> x;
    long long best = bestPurchase(r, c, k, profit);
    if (best == IMPOSSIBLE) cout << "IMPOSSIBLE\n";
    else cout << best << '\n';
    return 0;
}
