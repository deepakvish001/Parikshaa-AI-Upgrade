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

// p is prime. Return the number of pairs i < j for every signal 0..p-1, modulo MOD.
vector<int> signalCounts(int p, const vector<int>& keys) {
    vector<int> cnt(p, 0), factors;
    for (int key : keys) cnt[key]++;
    for (int rest = p - 1, q = 2; rest > 1; q++)
        if (rest % q == 0) {
            factors.push_back(q);
            while (rest % q == 0) rest /= q;
        }
    auto modPow = [p](long long b, int e) {
        long long r = 1;
        for (; e > 0; e >>= 1, b = b * b % p)
            if (e & 1) r = r * b % p;
        return r;
    };
    int g = 1;
    while (any_of(factors.begin(), factors.end(), [&](int f) { return modPow(g, (p - 1) / f) == 1; })) g++;
    vector<int> byLog(p - 1);
    for (int e = 0, x = 1; e < p - 1; e++, x = (long long)x * g % p) byLog[e] = cnt[x];
    vector<int> product = multiply(byLog, byLog);
    product.push_back(0);
    vector<long long> same(p, 0);
    for (int v = 1; v < p; v++) same[(long long)v * v % p] += cnt[v];
    vector<int> result(p, 0);
    long long half = (MOD + 1) / 2;
    for (int e = 0, x = 1; e < p - 1; e++, x = (long long)x * g % p) {
        long long ordered = (long long)product[e] + product[e + p - 1];
        result[x] = (ordered - same[x] + MOD) % MOD * half % MOD;  // viz: signal
    }
    long long zeros = cnt[0], n = keys.size();
    result[0] = (zeros * (zeros - 1) / 2 + zeros * (n - zeros)) % MOD;
    return result;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int p, n;
    cin >> p >> n;
    vector<int> keys(n);
    for (int& x : keys) cin >> x;
    for (int x : signalCounts(p, keys)) cout << x << ' ';
    cout << '\n';
    return 0;
}
