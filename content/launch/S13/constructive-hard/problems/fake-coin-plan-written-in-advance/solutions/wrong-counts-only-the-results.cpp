#include <bits/stdc++.h>
using namespace std;

// one row of w numbers (1 left, -1 right, 0 aside) for each coin
vector<vector<int>> makeRows(int n, int g, int w) {
    vector<vector<int>> rows;
    int groups = n / 3, first = 0, second = 0;
    if (n % 3 == 2 && g == 0) {
        rows = {{1, 1, -1}, {0, 0, -1}, {0, -1, 1}, {-1, 0, 1}};
        for (auto& r : rows) r.resize(w, r[2]);
        groups--;
        int power = 1;
        for (int i = 0; i < w - 2; i++) power *= 3;
        first = (power - 1) / 2;
        second = power + 2 * first;
    }
    for (int code = 1; groups > 0; code++) {
        vector<int> row(w, 0);
        int lead = 0;
        for (int c = w - 1, x = code; c >= 1; c--, x /= 3) {
            row[c] = x % 3 == 2 ? -1 : x % 3;
            if (row[c]) lead = row[c];
        }
        if (lead == -1 || code == first || code == second) continue;
        for (int turn = 0; turn < 3; turn++) {
            rows.push_back(row);
            for (int& v : row) v = v == 1 ? -1 : v + 1;
        }
        groups--;
    }
    if (n % 3) rows.push_back(vector<int>(w, 0));
    if (n % 3 == 2 && g) rows.push_back(vector<int>(w, 1));
    return rows;
}

// Return false if no plan works. Else fill side: one row for each weighing, where
// side[c][i] is 1 if coin i is on the left pan, -1 on the right, 0 aside (i = 0 is coin 0).
bool planWeighings(int n, int g, vector<vector<int>>& side) {
    if (n == 2 && g == 0) return false;
    int w = 0;
    for (int power = 1; (power + 1) / 2 < n && n > 1; power *= 3) w++;
    if (n > 5 && n % 3 == 2 && g == 0) g = 1;
    if (n == 5 && w < 3) w = 3;
    side.assign(w, vector<int>(n + 1, 0));
    vector<vector<int>> rows = makeRows(n, g, w);
    for (int coin = 1; coin <= n; coin++) {
        const vector<int>& row = rows[coin - 1];  // viz: coin
        for (int c = 0; c < w; c++) {
            side[c][coin] = row[c];
            side[c][0] -= row[c];
        }
    }
    return true;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, g;
    cin >> n >> g;
    vector<vector<int>> side;
    if (!planWeighings(n, g, side)) {
        cout << -1 << '\n';
        return 0;
    }
    cout << side.size() << '\n';
    for (auto& s : side) {
        string pan[2];
        int used = 0;
        for (int i = 0; i <= n; i++) {
            if (s[i] == 1) used++;
            if (s[i]) pan[s[i] == -1] += to_string(i) + " ";
        }
        cout << used << '\n' << pan[0] << '\n' << pan[1] << '\n';
    }
    return 0;
}
