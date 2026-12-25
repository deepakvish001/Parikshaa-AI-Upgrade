#include <bits/stdc++.h>
using namespace std;

using ll = long long;

// Return the largest profit.
ll bestLoop(int n, int m, ll w, const vector<vector<ll>>& value) {
    // two bits for each open end on the border: 0 none, 1 left end of a piece, 2 right end
    vector<int> slot(1 << (2 * m + 4), -1), states = {0}, nextStates;
    vector<ll> best = {0}, nextBest;
    ll answer = LLONG_MIN;
    for (int i = 0; i <= n; i++) {
        for (int j = 0; j <= m; j++) {
            int here = 2 * j, there = here + 2;
            ll cell = i < n && j < m ? value[i][j] : 0;
            nextStates.clear();
            nextBest.clear();
            auto keep = [&](int to, ll profit) {
                int down = to & ((4 << here) - 1);
                if (__builtin_popcount((down | down >> 1) & 0x55555) & 1) profit += cell;
                if (slot[to] < 0) {
                    slot[to] = nextStates.size();
                    nextStates.push_back(to);
                    nextBest.push_back(profit);
                } else {
                    nextBest[slot[to]] = max(nextBest[slot[to]], profit);
                }
            };
            for (size_t s = 0; s < states.size(); s++) {
                int state = states[s], left = state >> here & 3, up = state >> there & 3;
                int rest = state & ~(15 << here);
                ll profit = best[s];
                if (!left && !up) {
                    keep(rest, profit);
                    if (i < n && j < m) keep(rest | 1 << here | 2 << there, profit - 2 * w);
                } else if (!left || !up) {
                    if (i < n) keep(rest | (left | up) << here, profit - w);
                    if (j < m) keep(rest | (left | up) << there, profit - w);
                } else if (left == 1 && up == 2) {
                    if (rest == 0) answer = max(answer, profit);
                    else keep(rest, profit);
                } else if (left == 2 && up == 1) {
                    keep(rest, profit);
                } else {
                    // two left ends or two right ends: the partner of the inner one changes its side
                    int turn = left == 1 ? 2 : -2, at = left == 1 ? there : here, open = 1;
                    while (open > 0) {
                        at += turn;
                        int end = rest >> at & 3;
                        if (end) open += end == left ? 1 : -1;
                    }
                    keep(rest ^ 3 << at, profit);
                }
            }
            for (int s : nextStates) slot[s] = -1;
            swap(states, nextStates);  // viz: point
            swap(best, nextBest);
        }
        for (int& s : states) s <<= 2;
    }
    return answer;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m;
    ll w;
    cin >> n >> m >> w;
    vector<vector<ll>> value(n, vector<ll>(m));
    for (auto& row : value)
        for (auto& x : row) cin >> x;
    cout << bestLoop(n, m, w, value) << '\n';
    return 0;
}
