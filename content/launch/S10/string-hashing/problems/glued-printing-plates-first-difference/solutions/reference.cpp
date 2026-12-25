#include <bits/stdc++.h>
using namespace std;

typedef unsigned long long u64;
const u64 MOD = (1ULL << 61) - 1, BASE = 131542391;
u64 mulm(u64 a, u64 b) {
    __uint128_t p = (__uint128_t)a * b;
    u64 r = (u64)(p >> 61) + (u64)(p & MOD);
    return r >= MOD ? r - MOD : r;
}
u64 powm(u64 e) {
    u64 r = 1, b = BASE;
    for (; e; e >>= 1, b = mulm(b, b))
        if (e & 1) r = mulm(r, b);
    return r;
}
struct Plate {
    string word;  // empty for a glued plate
    int a, b;
};

vector<long long> firstDifferences(const vector<Plate>& plates, const vector<pair<int, int>>& asks) {
    int m = plates.size();
    vector<long long> size(m + 1, 0);
    vector<u64> value(m + 1, 0), power(m + 1, 1);
    vector<vector<u64>> pre(m + 1);
    for (int v = 1; v <= m; v++) {
        const Plate& p = plates[v - 1];
        if (!p.word.empty()) {
            pre[v].assign(p.word.size() + 1, 0);
            for (size_t i = 0; i < p.word.size(); i++) pre[v][i + 1] = (mulm(pre[v][i], BASE) + p.word[i]) % MOD;
            size[v] = p.word.size();
            value[v] = pre[v].back();
            power[v] = powm(size[v]);
        } else {
            size[v] = size[p.a] + size[p.b];
            value[v] = (mulm(value[p.a], power[p.b]) + value[p.b]) % MOD;
            power[v] = mulm(power[p.a], power[p.b]);
        }
    }
    auto prefix = [&](int v, long long k) {
        u64 h = 0;
        while (pre[v].empty()) {
            int a = plates[v - 1].a;
            if (k <= size[a]) v = a;
            else {
                h = (mulm(h, power[a]) + value[a]) % MOD;
                k -= size[a];
                v = plates[v - 1].b;
            }
        }
        return (mulm(h, powm(k)) + pre[v][k]) % MOD;
    };
    vector<long long> out;
    for (auto [x, y] : asks) {
        long long shorter = std::min(size[x], size[y]);
        if (size[x] == size[y] && value[x] == value[y]) {
            out.push_back(0);
            continue;
        }
        long long lo = 0, hi = shorter;
        while (lo < hi) {
            long long mid = (lo + hi + 1) / 2;
            if (prefix(x, mid) == prefix(y, mid)) {  // viz: probe
                lo = mid;
            } else {
                hi = mid - 1;
            }
        }
        out.push_back(lo + 1);  // viz: answer
    }
    return out;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int m, q;
    cin >> m >> q;
    vector<Plate> plates(m);
    for (auto& p : plates) {
        string kind;
        cin >> kind;
        p.a = p.b = 0;
        if (kind == "C") cin >> p.word;
        else cin >> p.a >> p.b;
    }
    vector<pair<int, int>> asks(q);
    for (auto& a : asks) cin >> a.first >> a.second;
    for (long long d : firstDifferences(plates, asks)) cout << d << '\n';
    return 0;
}
