#include <bits/stdc++.h>
using namespace std;

const int MOD = 998244353;

long long power(long long b, long long e) {
    long long r = 1;
    for (; e > 0; e >>= 1, b = b * b % MOD)
        if (e & 1) r = r * b % MOD;
    return r;
}

// Forward transform leaves the values in bit-reversed order; the inverse reads that order.
void ntt(vector<int>& a, bool inverse) {
    int n = a.size();
    vector<int> w(n);
    for (int h = 1; h < n; h *= 2) {
        long long step = power(3, (MOD - 1) / (2 * h)), cur = 1;
        if (inverse) step = power(step, MOD - 2);
        for (int j = 0; j < h; j++, cur = cur * step % MOD) w[h + j] = cur;
    }
    for (int k = 1; k < n; k *= 2) {
        int h = inverse ? k : n / (2 * k);
        for (int s = 0; s < n; s += 2 * h)
            for (int j = 0; j < h; j++) {
                int u = a[s + j], v = a[s + j + h];
                if (inverse) v = (long long)v * w[h + j] % MOD;
                int sum = u + v >= MOD ? u + v - MOD : u + v;
                int dif = u - v < 0 ? u - v + MOD : u - v;
                a[s + j] = sum;
                a[s + j + h] = inverse ? dif : (long long)dif * w[h + j] % MOD;
            }
    }
}

vector<int> multiply(vector<int> a, vector<int> b) {
    int size = a.size() + b.size() - 1, n = 1;
    while (n < size) n *= 2;
    a.resize(n);
    b.resize(n);
    ntt(a, false);
    ntt(b, false);
    long long scale = power(n, MOD - 2);
    for (int i = 0; i < n; i++) a[i] = (long long)a[i] * b[i] % MOD * scale % MOD;
    ntt(a, true);
    a.resize(size);
    return a;
}

// Return {start, k, slip places...} for every start with k <= 2 slips.
vector<vector<int>> nearMatches(const string& tape, const string& word) {
    int n = tape.size(), m = word.size();
    vector<int> tapeDot(n), tapeDash(n);
    for (int i = 0; i < n; i++) {
        tapeDot[i] = tape[i] == '.';
        tapeDash[i] = tape[i] == '-';
    }
    vector<vector<long long>> sums(3, vector<long long>(n - m + 1));
    for (int e = 0; e < 3; e++) {
        vector<int> onDot(m, 0), onDash(m, 0);
        for (int i = 0; i < m; i++) {
            long long j = m - 1 - i, weight = e == 0 ? 1 : e == 1 ? j : j * j % MOD;
            if (word[j] == '-') onDot[i] = weight;
            if (word[j] == '.') onDash[i] = weight;
        }
        vector<int> first = multiply(tapeDot, onDot), second = multiply(tapeDash, onDash);
        for (int s = 0; s <= n - m; s++) sums[e][s] = ((long long)first[m - 1 + s] + second[m - 1 + s]) % MOD;
    }
    vector<vector<int>> out;
    for (int s = 0; s <= n - m; s++) {
        int k = min(sums[0][s], 3LL);  // viz: start
        if (k == 0) out.push_back({s + 1, 0});
        if (k == 1) out.push_back({s + 1, 1, (int)sums[1][s] + 1});
        if (k == 2) {
            long long total = sums[1][s];
            long long squared = (2 * sums[2][s] - (int)total * (int)total) % MOD;
            squared = (squared + MOD) % MOD;
            long long gap = llround(sqrt((double)squared));
            out.push_back({s + 1, 2, (int)((total - gap) / 2) + 1, (int)((total + gap) / 2) + 1});
        }
    }
    return out;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m;
    string tape, word;
    cin >> n >> m >> tape >> word;
    vector<vector<int>> out = nearMatches(tape, word);
    cout << out.size() << '\n';
    for (const auto& row : out) {
        for (size_t i = 0; i < row.size(); i++) cout << (i ? " " : "") << row[i];
        cout << '\n';
    }
    return 0;
}
