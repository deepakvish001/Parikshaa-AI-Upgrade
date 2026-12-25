#include <bits/stdc++.h>
using namespace std;

const long long MOD = 2147483647LL;

struct Walk { int a, b, top, first, length; long long full; };

struct Bazaar {
    vector<int> parent, depth, head, start, order;
    vector<long long> up, down, power, ipower;
    int lift(int v, int d) const {
        while (depth[head[v]] > d) v = parent[head[v]];
        return order[start[head[v]] + d - depth[head[v]]];
    }
    long long upPart(int a, int w) const {
        return (up[a] - up[parent[w]] + MOD) % MOD * ipower[depth[w]] % MOD;
    }
    Walk split(int a, int b) const {
        int x = a, y = b;
        while (head[x] != head[y]) {
            if (depth[head[x]] > depth[head[y]]) x = parent[head[x]];
            else y = parent[head[y]];
        }
        int top = depth[x] < depth[y] ? x : y;
        int first = depth[a] - depth[top] + 1;
        return {a, b, top, first, first + depth[b] - depth[top], upPart(a, top)};
    }
    long long prefix(const Walk& s, int m) const {
        if (m <= s.first) return upPart(s.a, lift(s.a, depth[s.a] - m + 1));
        int k = m - s.first;
        int x = lift(s.b, depth[s.top] + k);
        long long tail = (down[x] - down[s.top] * power[k] % MOD + MOD) % MOD;
        return (s.full * power[k] + tail) % MOD;
    }
};

// parent[i] is the upper neighbour of corner i (parent[1] = 0). asks holds {a, b, c, d}.
vector<int> commonReading(int n, const string& letters, const vector<int>& parent,
                          const vector<array<int, 4>>& asks) {
    mt19937 rng((unsigned)chrono::steady_clock::now().time_since_epoch().count());
    long long base = 1000003 + rng() % 100000000;
    long long inverse = 1, rest = base, e = MOD - 2;
    for (; e; e >>= 1, rest = rest * rest % MOD)
        if (e & 1) inverse = inverse * rest % MOD;
    Bazaar s;
    s.parent = parent;
    s.depth.assign(n + 1, 0);
    s.head.assign(n + 1, 1);
    s.start.assign(n + 1, 0);
    s.order.assign(n + 1, 0);
    s.up.assign(n + 1, 0);
    s.down.assign(n + 1, 0);
    s.power.assign(n + 1, 1);
    s.ipower.assign(n + 1, 1);
    for (int i = 1; i <= n; i++) {
        s.power[i] = s.power[i - 1] * base % MOD;
        s.ipower[i] = s.ipower[i - 1] * inverse % MOD;
    }
    vector<int> size(n + 1, 1), heavy(n + 1, 0), length(n + 1, 0);
    for (int v = 1; v <= n; v++) {
        int p = parent[v], c = letters[v - 1] - 'a' + 1;
        s.depth[v] = p ? s.depth[p] + 1 : 0;
        s.up[v] = (s.up[p] + c * s.power[s.depth[v]]) % MOD;
        s.down[v] = (s.down[p] * base + c) % MOD;
    }
    for (int v = n; v > 1; v--) {
        int p = parent[v];
        size[p] += size[v];
        if (!heavy[p] || size[v] > size[heavy[p]]) heavy[p] = v;
    }
    for (int v = 1; v <= n; v++) {
        if (v > 1) s.head[v] = heavy[parent[v]] == v ? s.head[parent[v]] : v;
        length[s.head[v]]++;
    }
    int used = 0;
    for (int v = 1; v <= n; v++)
        if (s.head[v] == v) { s.start[v] = used; used += length[v]; }
    for (int v = 1; v <= n; v++) s.order[s.start[s.head[v]] + s.depth[v] - s.depth[s.head[v]]] = v;
    vector<int> answers;
    for (const auto& q : asks) {
        Walk one = s.split(q[0], q[1]), two = s.split(q[2], q[3]);
        int low = 0, high = min(one.length, two.length);
        while (low < high) {
            int mid = (low + high + 1) / 2;
            if (s.prefix(one, mid) == s.prefix(two, mid)) low = mid;  // viz: probe
            else high = mid - 1;
        }
        answers.push_back(low);  // viz: done
    }
    return answers;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, q;
    string letters;
    cin >> n >> q >> letters;
    vector<int> parent(n + 1, 0);
    for (int i = 2; i <= n; i++) cin >> parent[i];
    vector<array<int, 4>> asks(q);
    for (auto& a : asks) cin >> a[0] >> a[1] >> a[2] >> a[3];
    for (int x : commonReading(n, letters, parent, asks)) cout << x << '\n';
    return 0;
}
