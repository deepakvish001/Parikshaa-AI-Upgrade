#include <bits/stdc++.h>
using namespace std;

vector<int> serveCounts(vector<string>& grid, vector<int>& r, vector<int>& c, vector<int>& t) {
    int R = grid.size(), C = grid[0].size(), k = t.size();
    vector<int> owner(R * C, -1), when(R * C, 0), total(k, 0), order(k), front, nxt;
    for (int i = 0; i < k; i++) order[i] = i;
    stable_sort(order.begin(), order.end(), [&](int a, int b) { return t[a] < t[b]; });
    int now = 0, p = 0;
    int dx[4] = {1, -1, 0, 0}, dy[4] = {0, 0, 1, -1};
    auto offer = [&](int v, int who, int at, vector<int>& into) {
        if (owner[v] < 0) {
            owner[v] = who;
            when[v] = at;
            into.push_back(v);
        } else if (when[v] == at && who < owner[v]) {
            owner[v] = who;
        }
    };
    while (!front.empty() || p < k) {
        if (front.empty()) {
            now = t[order[p]];
            for (; p < k && t[order[p]] == now; p++) {
                int i = order[p];
                offer((r[i] - 1) * C + c[i] - 1, i, now, front);
            }
            continue;
        }
        nxt.clear();
        for (int cell : front) {
            int me = owner[cell];
            total[me]++; // viz: take
            for (int d = 0; d < 4; d++) {
                int x = cell / C + dx[d], y = cell % C + dy[d];
                if (x >= 0 && x < R && y >= 0 && y < C && grid[x][y] == '.') offer(x * C + y, me, now + 1, nxt);
            }
        }
        now++;
        for (; p < k && t[order[p]] == now; p++) {
            int i = order[p];
            offer((r[i] - 1) * C + c[i] - 1, i, now, nxt);
        }
        front.swap(nxt);
    }
    return total;
}

int main() {
    int R, C, k;
    cin >> R >> C >> k;
    vector<string> grid(R);
    for (auto& s : grid) cin >> s;
    vector<int> r(k), c(k), t(k);
    for (int i = 0; i < k; i++) cin >> r[i] >> c[i] >> t[i];
    vector<int> res = serveCounts(grid, r, c, t);
    for (int i = 0; i < k; i++) cout << res[i] << (i + 1 < k ? " " : "\n");
}
