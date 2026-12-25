#include <bits/stdc++.h>
using namespace std;

const long long M = 998244353;
typedef vector<vector<long long>> Grid;

Grid multiply(const Grid& x, const Grid& y) {
    Grid out(x.size(), vector<long long>(y[0].size(), 0));
    for (size_t i = 0; i < x.size(); i++)
        for (size_t k = 0; k < y.size(); k++)
            for (size_t j = 0; j < y[0].size(); j++) out[i][j] = (out[i][j] + x[i][k] * y[k][j]) % M;
    return out;
}

Grid add(Grid x, const Grid& y) {
    for (size_t i = 0; i < x.size(); i++)
        for (size_t j = 0; j < x[i].size(); j++) x[i][j] = (x[i][j] + y[i][j]) % M;
    return x;
}

pair<long long, long long> nightTotals(long long D, int A, vector<pair<long long, int>> fixed) {
    int S = 2 * A + 1;
    auto kind = [&](int j) { return j == 0 ? 0 : (j <= A ? 1 : 2); };
    Grid step(S, vector<long long>(S, 0));
    for (int i = 0; i < S; i++) step[i][0] = 1;
    step[0][1] = step[0][A + 1] = 1;
    for (int k = 1; k < A; k++) step[k][k + 1] = step[A + k][A + k + 1] = 1;
    for (int k = 1; k <= A; k++) step[k][A + 1] = 1;
    Grid night = step;
    for (int i = 0; i < S; i++)
        for (int j = 0; j < S; j++)
            if (kind(j) != 2) night[i][j] = 0;
    vector<pair<Grid, Grid>> blocks = {{step, night}};
    for (int bit = 1; bit < 60; bit++) {
        Grid P = blocks.back().first, Q = blocks.back().second;
        blocks.push_back({multiply(P, P), add(multiply(P, Q), multiply(Q, P))});
    }
    Grid count(1, vector<long long>(S, 0)), total = count;
    count[0][0] = 1;
    auto jump = [&](long long days) {
        for (int bit = 0; bit < 60; bit++)
            if (days >> bit & 1) {
                total = add(multiply(total, blocks[bit].first), multiply(count, blocks[bit].second));
                count = multiply(count, blocks[bit].first);  // viz: jump
            }
    };
    sort(fixed.begin(), fixed.end());
    long long at = 0;
    for (auto [day, wanted] : fixed) {
        jump(day - 1 - at);
        count = multiply(count, step);
        total = multiply(total, step);
        for (int j = 0; j < S; j++)
            if (kind(j) != wanted) count[0][j] = total[0][j] = 0;  // viz: fix
        if (wanted == 2) total = add(total, count);
        at = day;
    }
    jump(D - at);
    long long rosters = 0, nights = 0;
    for (int j = 0; j < S; j++) rosters = (rosters + count[0][j]) % M, nights = (nights + total[0][j]) % M;
    return {rosters, nights};
}

int main() {
    long long D;
    int A, m;
    cin >> D >> A >> m;
    vector<pair<long long, int>> fixed(m);
    for (auto& [x, t] : fixed) cin >> x >> t;
    auto [rosters, nights] = nightTotals(D, A, fixed);
    cout << rosters << ' ' << nights << '\n';
    return 0;
}
