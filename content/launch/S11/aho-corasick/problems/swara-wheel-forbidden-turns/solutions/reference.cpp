#include <bits/stdc++.h>
using namespace std;

const long long MOD = 1000000007;
typedef array<array<long long, 16>, 16> Matrix;

Matrix times(const Matrix& x, const Matrix& y, int size) {
    Matrix z{};
    for (int i = 0; i < size; i++)
        for (int j = 0; j < size; j++) {
            long long acc = 0;
            for (int t = 0; t < size; t++) acc = (acc + x[i][t] * y[t][j]) % MOD;
            z[i][j] = acc;
        }
    return z;
}

long long raised(long long base, long long exponent) {
    long long out = 1;
    for (; exponent; exponent >>= 1, base = base * base % MOD)
        if (exponent & 1) out = out * base % MOD;
    return out;
}

int countWheels(int n, const vector<string>& phrases) {
    const string swaras = "SRGMPDN";
    vector<array<int, 7>> go(1);
    go[0].fill(0);
    vector<char> bad(1, 0);
    for (const string& phrase : phrases) {
        int u = 0;
        for (char ch : phrase) {
            int c = swaras.find(ch);
            if (!go[u][c]) {
                go[u][c] = go.size();
                go.push_back({});
                bad.push_back(0);
            }
            u = go[u][c];
        }
        bad[u] = 1;
    }
    vector<int> fail(go.size(), 0), order(1, 0), safe, id(go.size(), -1);
    for (size_t at = 0; at < order.size(); at++) {
        int u = order[at];
        if (u) bad[u] |= bad[fail[u]];
        for (int c = 0; c < 7; c++) {
            int v = go[u][c];
            if (v) {
                fail[v] = u ? go[fail[u]][c] : 0;
                order.push_back(v);
            } else if (u) {
                go[u][c] = go[fail[u]][c];
            }
        }
    }
    for (size_t u = 0; u < go.size(); u++)
        if (!bad[u]) {
            id[u] = safe.size();
            safe.push_back(u);
        }
    int size = safe.size();
    Matrix step{};
    for (int i = 0; i < size; i++)
        for (int c = 0; c < 7; c++) {
            int v = go[safe[i]][c];
            if (!bad[v]) step[i][id[v]]++;
        }
    vector<int> primes, divisors;
    int rest = n;
    for (int p = 2; (long long)p * p <= rest; p++)
        if (rest % p == 0) {
            primes.push_back(p);
            while (rest % p == 0) rest /= p;
        }
    if (rest > 1) primes.push_back(rest);
    for (int d = 1; (long long)d * d <= n; d++)
        if (n % d == 0) {
            divisors.push_back(d);
            if (d != n / d) divisors.push_back(n / d);
        }
    sort(divisors.begin(), divisors.end());
    map<int, Matrix> powers;
    powers[1] = step;
    long long total = 0;
    for (int d : divisors) {
        if (d > 1) {
            int q = 0;
            for (int p : primes)
                if (d % p == 0) {
                    q = p;
                    break;
                }
            const Matrix& base = powers[d / q];
            Matrix result = base;
            for (int bit = 30 - __builtin_clz(q); bit >= 0; bit--) {
                result = times(result, result, size);
                if (q >> bit & 1) result = times(result, base, size);
            }
            powers[d] = result;
        }
        long long phi = n / d;
        for (int p : primes)
            if ((n / d) % p == 0) phi = phi / p * (p - 1);
        long long closed = 0;
        for (int i = 0; i < size; i++) closed += powers[d][i][i];
        total = (total + phi * (closed % MOD)) % MOD;  // viz: divisor
    }
    return total * raised(n, MOD - 2) % MOD;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m;
    cin >> n >> m;
    vector<string> phrases(m);
    for (auto& phrase : phrases) cin >> phrase;
    cout << countWheels(n, phrases) << '\n';
    return 0;
}
