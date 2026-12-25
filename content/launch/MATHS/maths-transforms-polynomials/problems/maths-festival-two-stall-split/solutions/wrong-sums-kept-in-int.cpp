#include <bits/stdc++.h>
using namespace std;

const int M = 998244353;

void subset_sums(vector<long long>& v, int sign) {
    int size = v.size();
    for (int h = 1; h < size; h *= 2)
        for (int s = 0; s < size; s += 2 * h)
            for (int j = s; j < s + h; j++) v[j + h] += sign * v[j];
}

// a[t], b[u] are the stall counts. Return the 2^k totals modulo 998244353.
vector<int> fairSplit(int k, int d, const vector<int>& a, const vector<int>& b) {
    int size = 1 << k;
    vector<int> bits(size, 0);
    for (int s = 1; s < size; s++) bits[s] = bits[s >> 1] + (s & 1);
    vector<vector<long long>> f(k + 1, vector<long long>(size, 0)), g = f, total = f;
    for (int s = 0; s < size; s++) {
        f[bits[s]][s] = a[s];
        g[bits[s]][s] = b[s];
    }
    for (int r = 0; r <= k; r++) {
        subset_sums(f[r], 1);
        subset_sums(g[r], 1);
    }
    for (int i = 0; i <= k; i++)
        for (int j = 0; i + j <= k; j++)
            if (abs(i - j) <= d)
                for (int s = 0; s < size; s++) total[i + j][s] += (int)f[i][s] * (int)g[j][s];  // viz: pair
    vector<int> result(size, 0);
    for (int r = 0; r <= k; r++) {
        subset_sums(total[r], -1);
        for (int s = 0; s < size; s++)
            if (bits[s] == r) result[s] = total[r][s] % M;
    }
    return result;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int k, d;
    cin >> k >> d;
    vector<int> a(1 << k), b(1 << k);
    for (int& x : a) cin >> x;
    for (int& x : b) cin >> x;
    vector<int> r = fairSplit(k, d, a, b);
    for (size_t i = 0; i < r.size(); i++) cout << r[i] << (i + 1 < r.size() ? ' ' : '\n');
    return 0;
}
