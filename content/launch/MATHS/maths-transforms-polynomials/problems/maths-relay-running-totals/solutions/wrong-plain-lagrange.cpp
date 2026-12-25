#include <bits/stdc++.h>
using namespace std;

const long long MOD = 998244353;

static long long power(long long b, long long e) {
    long long r = 1;
    for (; e; e >>= 1, b = b * b % MOD)
        if (e & 1) r = r * b % MOD;
    return r;
}

// Lagrange weights of the nodes 0 .. count-1 at the point t
static vector<long long> weights(int count, long long t, const vector<long long>& inv) {
    vector<long long> after(count + 1, 1), out(count);
    for (int i = count - 1; i >= 0; i--) after[i] = after[i + 1] * ((t - i + MOD) % MOD) % MOD;
    long long before = 1;
    for (int i = 0; i < count; i++) {
        long long w = before * after[i + 1] % MOD * inv[i] % MOD * inv[count - 1 - i] % MOD;
        out[i] = (count - 1 - i) & 1 ? (MOD - w) % MOD : w;
        before = before * ((t - i + MOD) % MOD) % MOD;
    }
    return out;
}

static long long dot(const vector<long long>& a, const vector<long long>& b) {
    long long s = 0;
    for (size_t i = 0; i < a.size(); i++) s = (s + a[i] * b[i]) % MOD;
    return s;
}

// Return one score modulo 998244353 for every pair {l, r}.
vector<long long> seasonScores(int k, const vector<long long>& points, const vector<pair<long long, long long>>& queries) {
    int top = k + 3;
    vector<long long> inv(top, 1), f(top, 0), p(top, 0), q(top, 0), res;
    long long fact = 1;
    for (int i = 1; i < top; i++) {
        fact = fact * i % MOD;
        inv[i] = power(fact, MOD - 2);
    }
    for (int i = 1; i <= k + 1; i++) f[i] = points[i - 1];
    f[0] = dot(weights(k + 1, MOD - 1, inv), points);
    f[k + 2] = dot(weights(k + 1, k + 1, inv), points);
    for (int x = 1; x < top; x++) {
        p[x] = (p[x - 1] + f[x]) % MOD;
        q[x] = (q[x - 1] + x * f[x]) % MOD;
    }
    for (auto [l, r] : queries) {
        auto slow = [&](long long t) {
            vector<long long> out(top);
            for (int i = 0; i < top; i++) {
                long long a = 1, b = 1;
                for (int j = 0; j < top; j++)
                    if (j != i) {
                        a = a * ((t - j + MOD) % MOD) % MOD;
                        b = b * ((i - j + MOD) % MOD) % MOD;
                    }
                out[i] = a * power(b, MOD - 2) % MOD;
            }
            return out;
        };
        vector<long long> high = slow(r % MOD);
        vector<long long> low = slow((l - 1) % MOD);
        long long gain = (dot(high, p) - dot(low, p) + MOD) % MOD;
        long long moved = (dot(high, q) - dot(low, q) + MOD) % MOD;
        res.push_back(((r + 1) % MOD * gain - moved + MOD) % MOD);  // viz: query
    }
    return res;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int k, q;
    cin >> k >> q;
    vector<long long> points(k + 1);
    for (auto& v : points) cin >> v;
    vector<pair<long long, long long>> queries(q);
    for (auto& [l, r] : queries) cin >> l >> r;
    for (long long v : seasonScores(k, points, queries)) cout << v << '\n';
    return 0;
}
