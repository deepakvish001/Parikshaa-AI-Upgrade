#include <bits/stdc++.h>
using namespace std;

const long long MODP = 998244353;

long long power(long long b, long long e) {
    long long r = 1;
    for (; e; e >>= 1, b = b * b % MODP)
        if (e & 1) r = r * b % MODP;
    return r;
}
// c[0] is the number of screws of size 1. Return the m probabilities mod 998244353.
vector<long long> runOutChances(const vector<int>& c) {
    int m = c.size(), total = accumulate(c.begin() + 1, c.end(), 0);
    vector<vector<int>> ways(m, vector<int>(total + 1, 0));
    ways[0][0] = 1;
    for (int i = 1; i < m; i++) {
        for (int j = i; j > 0; j--) {
            for (int s = total; s >= c[i]; s--) ways[j][s] = (ways[j][s] + (long long)ways[j - 1][s - c[i]]) % MODP;  // viz: take
        }
    }
    vector<long long> inverse(total + 1), group(m, 0);
    for (int s = 0; s <= total; s++) inverse[s] = power(c[0] + s, MODP - 2);
    for (int j = 0; j < m; j++) {
        for (int s = 0; s <= total; s++) group[j] = (group[j] + ways[j][s] * inverse[s]) % MODP;
        group[j] = group[j] * c[0] % MODP;  // viz: group
    }
    vector<vector<long long>> choose(m, vector<long long>(m, 0));
    for (int j = 0; j < m; j++) {
        choose[j][0] = 1;
        for (int r = 1; r <= j; r++) choose[j][r] = (choose[j - 1][r - 1] + choose[j - 1][r]) % MODP;
    }
    vector<long long> result(m);
    for (int r = 0; r < m; r++) {
        long long value = 0;
        for (int j = r; j < m; j++) {
            long long term = choose[j][r] * group[j] % MODP;
            value = (value + ((j - r) % 2 ? MODP - term : term)) % MODP;
        }
        result[r] = value;  // viz: exact
    }
    return result;
}

int main() {
    int m;
    cin >> m;
    vector<int> c(m);
    for (int& v : c) cin >> v;
    vector<long long> result = runOutChances(c);
    for (int i = 0; i < m; i++) cout << result[i] << (i + 1 < m ? ' ' : '\n');
    return 0;
}
