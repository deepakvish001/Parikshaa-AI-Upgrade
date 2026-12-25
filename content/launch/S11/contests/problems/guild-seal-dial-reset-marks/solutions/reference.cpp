#include <bits/stdc++.h>
using namespace std;

long long power(long long b, long long e, long long p) {
    long long r = 1 % p;
    for (; e > 0; e >>= 1, b = b * b % p)
        if (e & 1) r = r * b % p;
    return r;
}

// marks is a list of pairs {s, t}. Return the number after T nights.
long long dialAfter(long long p, long long a, long long x, long long T, const vector<pair<int, int>>& marks) {
    long long order = p - 1, rest = order;
    vector<long long> primes;
    for (long long q = 2; q * q <= rest; q++) {
        if (rest % q) continue;
        primes.push_back(q);
        while (rest % q == 0) rest /= q;
    }
    if (rest > 1) primes.push_back(rest);
    long long g = 1;
    auto bad = [&]() {
        for (long long q : primes)
            if (power(g, order / q, p) == 1) return true;
        return false;
    };
    while (bad()) g++;
    int k = marks.size();
    long long step = min(order, (long long)sqrtl((long double)order * (2 * k + 2)) + 1);
    unordered_map<long long, int> baby;
    baby.reserve(step * 2);
    long long value = 1;
    for (long long i = 0; i < step; i++) {
        baby[value] = i;
        value = value * g % p;
    }
    long long back = power(value, p - 2, p);
    auto logOf = [&](long long y) {
        for (long long giant = 0;; giant++) {
            auto it = baby.find(y);
            if (it != baby.end()) return giant * step + it->second;
            y = y * back % p;
        }
    };
    long long alpha = logOf(a);
    long long common = __gcd(alpha, order), length = order / common;
    long long u = alpha / common % length, w = length, s0 = 1, s1 = 0;
    while (w) {
        long long t = u / w;
        u -= t * w;
        swap(u, w);
        s0 -= t * s1;
        swap(s0, s1);
    }
    long long inverse = (s0 % length + length) % length;
    auto place = [&](long long y) {
        long long l = logOf(y);
        return make_pair(l % common, l / common % length * inverse % length);
    };
    unordered_map<long long, vector<pair<long long, int>>> groups;
    for (int i = 0; i < k; i++) {
        auto [coset, pos] = place(marks[i].first);
        groups[coset].push_back({pos, i});
    }
    for (auto& it : groups) sort(it.second.begin(), it.second.end());
    vector<long long> starts = {x};
    for (auto& m : marks) starts.push_back(m.second);
    vector<pair<int, long long>> jump;
    for (long long y : starts) {
        auto [coset, pos] = place(y);
        auto it = groups.find(coset);
        if (it == groups.end()) {
            jump.push_back({-1, 0});
            continue;
        }
        auto& group = it->second;
        size_t at = lower_bound(group.begin(), group.end(), make_pair(pos, -1)) - group.begin();
        auto found = group[at % group.size()];
        jump.push_back({found.second, (found.first - pos + length) % length});
    }
    int cur = 0;
    vector<long long> seen(k + 1, -1);
    while (true) {
        auto [mark, dist] = jump[cur];  // viz: look
        if (mark < 0 || T <= dist) break;
        if (seen[cur] >= 0) {
            T %= seen[cur] - T;
            seen.assign(k + 1, -1);
            if (T <= dist) break;
        }
        seen[cur] = T;
        T -= dist + 1;
        cur = mark + 1;
    }
    return starts[cur] * power(a, T % order, p) % p;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    long long p, a, x, T;
    int k;
    cin >> p >> a >> x >> T >> k;
    vector<pair<int, int>> marks(k);
    for (auto& m : marks) cin >> m.first >> m.second;
    cout << dialAfter(p, a, x, T, marks) << '\n';
    return 0;
}
