#include <bits/stdc++.h>
using namespace std;

const long long MOD = 998244353;

struct Rod {
    int u, v, copper;
};
long long power(long long b, long long e) {
    long long r = 1;
    for (; e > 0; e >>= 1, b = b * b % MOD)
        if (e & 1) r = r * b % MOD;
    return r;
}

// The sum over all frames of weight^(number of copper rods).
long long weightedFrames(int n, int d, const vector<Rod>& rods, long long weight) {
    int size = n - 1, width = 2 * d + 1;  // the last atom is left out
    vector<vector<long long>> band(n, vector<long long>(width, 0));  // band[r][j - r + d] is the entry (r, j)
    auto addTo = [](long long& x, long long y) { x = (x + y) % MOD; };
    for (auto& rod : rods) {
        long long w = rod.copper ? weight : 1;
        addTo(band[rod.u - 1][d], w);
        addTo(band[rod.v - 1][d], w);
        if (rod.v < n) {
            addTo(band[rod.u - 1][d + rod.v - rod.u], MOD - w);
            addTo(band[rod.v - 1][d + rod.u - rod.v], MOD - w);
        }
    }
    // rows that can still have a number in the current column, all cut to start there
    vector<vector<long long>> active;
    for (int r = 0; r < min(d, size); r++) {
        vector<long long> row(band[r].begin() + d - r, band[r].end());
        row.resize(width, 0);
        active.push_back(row);
    }
    long long result = 1;
    for (int col = 0; col < size; col++) {
        if (col + d < size) active.push_back(band[col + d]);
        size_t at = 0;
        while (at < active.size() && active[at][0] == 0) at++;
        if (at == active.size()) return 0;
        if (at > 0) {
            swap(active[0], active[at]);
            result = (MOD - result) % MOD;
        }
        vector<long long> top = active[0];
        active.erase(active.begin());
        long long inverse = power(top[0], MOD - 2);
        for (auto& row : active) {
            long long f = MOD - row[0] * inverse % MOD;
            for (int j = 1; j < width; j++) row[j - 1] = j <= d ? (row[j] + f * top[j]) % MOD : row[j];
            row[width - 1] = 0;
        }
        result = result * top[0] % MOD;  // viz: column
    }
    return result;
}

// Return the number of frames with an even number of copper rods, modulo MOD.
long long evenCopperFrames(int n, int d, const vector<Rod>& rods) {
    long long all = weightedFrames(n, d, rods, 1), signedSum = weightedFrames(n, d, rods, MOD - 1);
    return (all + signedSum) % MOD * ((MOD + 1) / 2) % MOD;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m, d;
    cin >> n >> m >> d;
    vector<Rod> rods(m);
    for (auto& rod : rods) cin >> rod.u >> rod.v >> rod.copper;
    cout << evenCopperFrames(n, d, rods) << '\n';
    return 0;
}
