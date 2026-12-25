#include <bits/stdc++.h>
using namespace std;

// h[r*m + c] is the height of the plot in row r, column c. Return the count.
int bothPonds(int n, int m, const vector<int>& h) {
    vector<char> got(n * m, 0);
    for (int side = 0; side < 2; side++) {
        int bit = 1 << side;
        vector<int> todo;
        auto start = [&](int cell) {
            if (!(got[cell] & bit)) {
                got[cell] |= bit;
                todo.push_back(cell);
            }
        };
        for (int c = 0; c < m; c++) start(side == 0 ? c : (n - 1) * m + c);
        for (int r = 0; r < n; r++) start(side == 0 ? r * m : r * m + m - 1);
        for (size_t i = 0; i < todo.size(); i++) {
            int cell = todo[i], r = cell / m, c = cell % m;
            int next[4] = {r > 0 ? cell - m : -1, r < n - 1 ? cell + m : -1, c > 0 ? cell - 1 : -1, c < m - 1 ? cell + 1 : -1};
            for (int to : next) {
                if (to >= 0 && !(got[to] & bit) && h[to] >= h[cell]) {
                    got[to] |= bit;  // viz: climb
                    todo.push_back(to);
                }
            }
        }
    }
    int total = 0;
    for (char g : got) total += g == 3;
    return total;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m;
    cin >> n >> m;
    vector<int> h(n * m);
    for (int& x : h) cin >> x;
    cout << bothPonds(n, m, h) << '\n';
    return 0;
}
