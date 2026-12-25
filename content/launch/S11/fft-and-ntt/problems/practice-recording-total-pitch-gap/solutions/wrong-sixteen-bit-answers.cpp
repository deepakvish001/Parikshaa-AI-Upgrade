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

// pitches are 1..10. Return the gap of every start, in order.
vector<long long> pitchGaps(const vector<int>& recording, const vector<int>& phrase) {
    int n = recording.size(), m = phrase.size();
    vector<long long> both(n - m + 1, 0), out(n - m + 1, 0);
    for (int level = 1; level <= 10; level++) {
        vector<int> a(n), b(m);
        for (int i = 0; i < n; i++) a[i] = recording[i] >= level;
        for (int i = 0; i < m; i++) b[i] = phrase[m - 1 - i] >= level;
        vector<int> product = multiply(a, b);
        for (int s = 0; s <= n - m; s++) both[s] += product[m - 1 + s];
    }
    long long total = accumulate(phrase.begin(), phrase.end(), 0LL);
    long long window = accumulate(recording.begin(), recording.begin() + m, 0LL);
    for (int s = 0; s <= n - m; s++) {
        out[s] = window + total - 2 * both[s];  // viz: gap
        if (s + m < n) window += recording[s + m] - recording[s];
    }
    return out;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m;
    cin >> n >> m;
    vector<int> recording(n), phrase(m);
    for (int& x : recording) cin >> x;
    for (int& x : phrase) cin >> x;
    for (long long x : pitchGaps(recording, phrase)) cout << (short)x << ' ';
    cout << '\n';
    return 0;
}
