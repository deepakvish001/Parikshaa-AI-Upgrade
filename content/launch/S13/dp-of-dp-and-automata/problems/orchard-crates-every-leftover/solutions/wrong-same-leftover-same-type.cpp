#include <bits/stdc++.h>
using namespace std;

const long long MOD = 1000000007;

long long flexibleRows(int m, long long n, const vector<int>& sizes) {
    int full = (1 << m) - 1;
    vector<long long> many(m, 0);
    for (int w : sizes) many[w % m] = 1;

    // all sets of leftovers that can appear, as bit masks
    vector<int> number(1 << m, -1), sets = {1};
    number[1] = 0;
    vector<vector<int>> after;
    for (size_t s = 0; s < sets.size(); s++) {
        int have = sets[s];
        vector<int> to(m, 0);
        for (int r = 0; r < m; r++) {
            if (!many[r]) continue;
            int grown = have | ((have << r | have >> (m - r)) & full);
            if (number[grown] < 0) {
                number[grown] = (int)sets.size();
                sets.push_back(grown);
            }
            to[r] = number[grown];
        }
        after.push_back(to);
    }

    // the polynomial: a set with h * (its period) = m waits with the same number of types
    vector<long long> poly = {1};
    for (int h = 1; h <= m; h++) {
        if (m % h) continue;
        long long stay = 0;
        for (int r = 0; r < m; r++) {
            if (r * h % m == 0) stay += many[r];
        }
        for (int turn = 0; turn < m / h; turn++) {
            vector<long long> longer(poly.size() + 1, 0);
            for (size_t i = 0; i < poly.size(); i++) {
                longer[i + 1] = (longer[i + 1] + poly[i]) % MOD;
                longer[i] = (longer[i] + (MOD - stay) * poly[i]) % MOD;
            }
            poly = longer;
        }
    }
    int order = (int)poly.size() - 1;

    // terms[j] is the answer for a row of j baskets
    vector<long long> ways(sets.size()), terms;
    for (size_t s = 0; s < sets.size(); s++) ways[s] = sets[s] == full;
    for (int j = 0; j < order; j++) {
        terms.push_back(ways[0]);  // viz: term
        vector<long long> fresh(sets.size(), 0);
        for (size_t s = 0; s < sets.size(); s++) {
            long long total = 0;
            for (int r = 0; r < m; r++) total += many[r] * ways[after[s][r]];
            fresh[s] = total % MOD;
        }
        ways = fresh;
    }

    // x^n modulo the polynomial
    vector<long long> power(order, 0);
    power[0] = 1;
    for (int bit = 62; bit >= 0; bit--) {
        vector<long long> square(2 * order, 0);
        int shift = n >> bit & 1;
        for (int i = 0; i < order; i++) {
            for (int j = 0; j < order; j++) {
                square[i + j + shift] = (square[i + j + shift] + power[i] * power[j]) % MOD;
            }
        }
        for (int top = 2 * order - 1; top >= order; top--) {
            long long x = MOD - square[top];
            for (int i = 0; i < order; i++) {
                square[top - order + i] = (square[top - order + i] + x * poly[i]) % MOD;
            }
        }
        for (int i = 0; i < order; i++) power[i] = square[i];
    }
    long long answer = 0;
    for (int i = 0; i < order; i++) answer = (answer + power[i] * terms[i]) % MOD;
    return answer;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int m, k;
    long long n;
    cin >> m >> k >> n;
    vector<int> sizes(k);
    for (int& w : sizes) cin >> w;
    cout << flexibleRows(m, n, sizes) << '\n';
    return 0;
}
