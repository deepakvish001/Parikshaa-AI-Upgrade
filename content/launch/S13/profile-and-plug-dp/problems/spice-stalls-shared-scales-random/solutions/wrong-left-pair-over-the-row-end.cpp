#include <bits/stdc++.h>
using namespace std;

const long long MOD = 998244353;

const char NEVER = 9;

// cost[S] = how many pairs we lose if all border places of the set S must hold a trader who stays free.
// Changes cost to the list after place (row, j); returns how much the best number of pairs grows (0 or 1).
int nextList(string& cost, int j, bool taken) {
    int here = 1 << j, total = cost.size(), left = j ? here >> 1 : (total > 2 ? total >> 1 : 0);
    string fresh(total, NEVER);
    for (int S = 0; S < total; S++) {
        if (S & here) {
            if (taken) fresh[S] = cost[S ^ here];
            continue;
        }
        fresh[S] = cost[S];
        if (taken) {
            if (cost[S | here] < NEVER) fresh[S] = min<int>(fresh[S], cost[S | here] - 1);  // a pair with the trader above
            if (left && !(S & left) && cost[S | left] < NEVER)
                fresh[S] = min<int>(fresh[S], cost[S | left] - 1);  // a pair with the trader to the left
        }
    }
    int grow = -fresh[0];
    for (char& x : fresh)
        if (x < NEVER) x += grow;
    cost = fresh;
    return grow;
}

struct Move {
    int yes, no, grow;
};

// Return the expected number of pairs modulo 998244353.
int expectedPairs(int r, int c, const vector<vector<int>>& open) {
    // number all lists that can appear before column j, and write down their moves
    vector<unordered_map<string, int>> number(c);
    vector<vector<string>> order(c);
    vector<vector<Move>> moves(c);
    string first(1 << c, NEVER);
    first[0] = 0;
    number[0][first] = 0;
    order[0].push_back(first);
    bool changed = true;
    while (changed) {
        changed = false;
        for (int j = 0; j < c; j++) {
            int after = (j + 1) % c;
            while (moves[j].size() < order[j].size()) {
                changed = true;
                Move m = {0, 0, 0};
                for (int taken = 0; taken < 2; taken++) {
                    string cost = order[j][moves[j].size()];
                    int grow = nextList(cost, j, taken == 1);
                    auto spot = number[after].find(cost);
                    int id = spot == number[after].end() ? (int)order[after].size() : spot->second;
                    if (spot == number[after].end()) {
                        number[after][cost] = id;
                        order[after].push_back(cost);
                    }
                    if (taken) {
                        m.yes = id;
                        m.grow = grow;
                    } else {
                        m.no = id;
                    }
                }
                moves[j].push_back(m);
            }
        }
    }

    long long inverse = 1, base = 100, answer = 0;
    for (long long e = MOD - 2; e > 0; e /= 2, base = base * base % MOD)
        if (e & 1) inverse = inverse * base % MOD;
    vector<long long> chance(order[0].size(), 0);
    chance[0] = 1;
    for (int i = 0; i < r; i++) {
        for (int j = 0; j < c; j++) {
            long long yes = open[i][j] * inverse % MOD, no = (1 - yes + MOD) % MOD;
            vector<long long> following(order[(j + 1) % c].size(), 0);
            for (size_t s = 0; s < chance.size(); s++) {
                if (chance[s] == 0) continue;
                const Move& m = moves[j][s];
                long long x = chance[s] * yes % MOD;
                following[m.yes] = (following[m.yes] + x) % MOD;
                following[m.no] = (following[m.no] + chance[s] * no) % MOD;
                if (m.grow) answer = (answer + x) % MOD;
            }
            chance.swap(following);  // viz: place
        }
    }
    return (int)answer;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int r, c;
    cin >> r >> c;
    vector<vector<int>> open(r, vector<int>(c));
    for (auto& row : open)
        for (int& x : row) cin >> x;
    cout << expectedPairs(r, c, open) << '\n';
    return 0;
}
