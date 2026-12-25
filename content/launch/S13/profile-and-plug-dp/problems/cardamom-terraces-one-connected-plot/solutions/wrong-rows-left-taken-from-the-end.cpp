#include <bits/stdc++.h>
using namespace std;

using ll = long long;
using Matrix = vector<vector<ll>>;
const ll MOD = 1000000007;

Matrix times(const Matrix& a, const Matrix& b) {
    int size = b.size();
    Matrix c(a.size(), vector<ll>(size, 0));
    for (size_t i = 0; i < a.size(); i++)
        for (int k = 0; k < size; k++)
            if (a[i][k])
                for (int j = 0; j < size; j++) c[i][j] = (c[i][j] + a[i][k] * b[k][j]) % MOD;
    return c;
}

// The state after a row with the chosen cells in mask, or empty. Not started: all 0. Finished: one number 99.
vector<int> stepRow(const vector<int>& state, int mask, int m) {
    if (state.size() == 1 && state[0] == 99) return mask == 0 ? state : vector<int>();
    int most = *max_element(state.begin(), state.end());
    if (mask == 0) {
        if (most == 0) return state;
        return most == 1 ? vector<int>{99} : vector<int>();
    }
    vector<int> all(state);  // the old row, then the new row
    for (int j = 0; j < m; j++) all.push_back(mask >> j & 1 ? 10 + j : 0);
    auto join = [&](int a, int b) {
        if (a && b)
            for (int& x : all)
                if (x == b) x = a;
    };
    for (int j = 0; j < m; j++) {
        join(all[m + j], all[j]);
        if (j) join(all[m + j], all[m + j - 1]);
    }
    for (int j = 0; j < m; j++)
        if (all[j] && !std::count(all.begin() + m, all.end(), all[j])) return {};
    map<int, int> name = {{0, 0}};
    vector<int> after;
    for (int j = 0; j < m; j++) after.push_back(name.emplace(all[m + j], name.size()).first->second);
    return after;
}

// Return the number of plots modulo 10^9 + 7.
int plotCount(long long n, int m, int p, const vector<string>& pattern) {
    vector<vector<int>> order = {vector<int>(m, 0), {99}};
    map<vector<int>, int> place = {{order[0], 0}, {order[1], 1}};
    vector<vector<int>> to;
    for (size_t s = 0; s < order.size(); s++) {
        to.push_back({});
        for (int mask = 0; mask < 1 << m; mask++) {
            vector<int> after = stepRow(order[s], mask, m);
            if (!after.empty() && !place.count(after)) {
                place[after] = order.size();
                order.push_back(after);
            }
            to[s].push_back(after.empty() ? -1 : place[after]);
        }
    }
    int size = order.size();
    vector<Matrix> rows;
    for (const string& text : pattern) {
        Matrix matrix(size, vector<ll>(size, 0));
        for (int s = 0; s < size; s++)
            for (int mask = 0; mask < 1 << m; mask++) {
                bool fits = to[s][mask] >= 0;
                for (int j = 0; j < m; j++)
                    if ((mask >> j & 1) && text[j] == '#') fits = false;
                if (fits) matrix[s][to[s][mask]]++;
            }
        rows.push_back(matrix);  // viz: row
    }
    Matrix copy = rows[0], ways(1, vector<ll>(size, 0));
    for (int r = 1; r < p; r++) copy = times(copy, rows[r]);
    ways[0][0] = 1;
    long long copies = n / p;
    while (copies > 0) {
        if (copies & 1) ways = times(ways, copy);
        copies >>= 1;  // viz: bit
        if (copies > 0) copy = times(copy, copy);
    }
    for (int r = 0; r < n % p; r++) ways = times(ways, rows[p - 1 - r]);
    ll total = 0;
    for (int s = 1; s < size; s++)
        if (s == 1 || *max_element(order[s].begin(), order[s].end()) == 1) total += ways[0][s];
    return total % MOD;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    long long n;
    int m, p;
    cin >> n >> m >> p;
    vector<string> pattern(p);
    for (auto& row : pattern) cin >> row;
    cout << plotCount(n, m, p, pattern) << '\n';
    return 0;
}
