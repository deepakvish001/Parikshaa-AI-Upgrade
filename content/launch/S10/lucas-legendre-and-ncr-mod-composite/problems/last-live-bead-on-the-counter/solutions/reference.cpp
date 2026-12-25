#include <bits/stdc++.h>
using namespace std;

long long power(long long x, long long e, long long m) {
    long long r = 1 % m;
    for (x %= m; e > 0; e >>= 1, x = x * x % m)
        if (e & 1) r = r * x % m;
    return r;
}

struct Part {
    long long p, a, q, phi, weight;
    vector<long long> table;
};

// Return {zeros, digit} for each query {n, k}.
vector<pair<long long, long long>> lastBeads(long long b, const vector<pair<long long, long long>>& queries) {
    vector<Part> parts;
    long long left = b;
    for (long long p = 2; left > 1; p++) {
        if (p * p > left) p = left;
        if (left % p) continue;
        Part part{p, 0, 1, 0, 0, {}};
        while (left % p == 0) left /= p, part.a++, part.q *= p;
        part.phi = part.q / p * (p - 1);
        part.table.assign(part.q, 1);
        for (long long i = 1; i < part.q; i++) part.table[i] = part.table[i - 1] * (i % p ? i : 1) % part.q;
        part.weight = b / part.q * power(b / part.q, part.phi - 1, part.q);
        parts.push_back(part);
    }
    vector<pair<long long, long long>> answers;
    for (auto [n, k] : queries) {
        vector<long long> vs, units;
        long long zeros = 1000;
        for (const Part& part : parts) {
            long long args[3] = {n, k, n - k}, count[3], unit[3];
            for (int s = 0; s < 3; s++) {
                long long m = args[s], c = 0, u = 1, full = 0;
                while (m) {
                    full += m / part.q;
                    u = u * part.table[m % part.q] % part.q;
                    m /= part.p;
                    c += m;
                }
                if (full & 1) u = u * part.table[part.q - 1] % part.q;
                count[s] = c, unit[s] = u;
            }
            long long v = count[0] - count[1] - count[2];  // viz: prime
            vs.push_back(v);
            units.push_back(unit[0] * power(unit[1] * unit[2], part.phi - 1, part.q) % part.q);
            zeros = min(zeros, v / part.a);
        }
        long long total = 0;
        for (size_t i = 0; i < parts.size(); i++) {
            const Part& part = parts[i];
            long long inverse = power(b / part.q, part.phi - 1, part.q);
            long long rest = units[i] * power(part.p, vs[i] - part.a * zeros, part.q) % part.q;
            rest = rest * power(inverse, zeros, part.q) % part.q;
            total = (total + rest * part.weight) % b;
        }
        answers.push_back({zeros, total});
    }
    return answers;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    long long b, t;
    cin >> b >> t;
    vector<pair<long long, long long>> queries(t);
    for (auto& query : queries) cin >> query.first >> query.second;
    for (auto [zeros, digit] : lastBeads(b, queries)) cout << zeros << ' ' << digit << '\n';
    return 0;
}
