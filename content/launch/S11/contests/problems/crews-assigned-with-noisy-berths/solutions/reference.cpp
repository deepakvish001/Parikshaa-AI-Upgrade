#include <bits/stdc++.h>
using namespace std;

const long long MOD = 998244353;

long long power(long long b, long long e) {
    long long r = 1;
    while (e > 0) {
        if (e & 1) r = r * b % MOD;
        b = b * b % MOD;
        e >>= 1;
    }
    return r;
}

void transform(vector<long long>& a, bool back) {
    int n = a.size();
    for (int i = 1, j = 0; i < n; i++) {
        int bit = n >> 1;
        for (; j & bit; bit >>= 1) j ^= bit;
        j ^= bit;
        if (i < j) swap(a[i], a[j]);
    }
    for (int len = 2; len <= n; len <<= 1) {
        long long w = power(3, (MOD - 1) / len);
        if (back) w = power(w, MOD - 2);
        vector<long long> roots(len / 2, 1);
        for (int i = 1; i < len / 2; i++) roots[i] = roots[i - 1] * w % MOD;
        for (int i = 0; i < n; i += len) {
            for (int k = 0; k < len / 2; k++) {
                long long u = a[i + k], v = a[i + k + len / 2] * roots[k] % MOD;
                a[i + k] = (u + v) % MOD;
                a[i + k + len / 2] = (u - v + MOD) % MOD;
            }
        }
    }
    if (back) {
        long long inverse = power(n, MOD - 2);
        for (auto& x : a) x = x * inverse % MOD;
    }
}

vector<long long> times(vector<long long> a, vector<long long> b) {
    int size = a.size() + b.size() - 1;
    if (min(a.size(), b.size()) <= 40) {
        vector<long long> c(size, 0);
        for (size_t i = 0; i < a.size(); i++)
            for (size_t j = 0; j < b.size(); j++) c[i + j] = (c[i + j] + a[i] * b[j]) % MOD;
        return c;
    }
    int len = 1;
    while (len < size) len <<= 1;
    a.resize(len);
    b.resize(len);
    transform(a, false);
    transform(b, false);
    for (int i = 0; i < len; i++) a[i] = a[i] * b[i] % MOD;
    transform(a, true);
    a.resize(size);
    return a;
}

long long countPlans(int m, const vector<int>& x, const vector<int>& y, int t) {
    int n = x.size();
    int top = m + 2 * n + 3;
    vector<long long> fact(top, 1), inv(top, 1);
    for (int i = 1; i < top; i++) fact[i] = fact[i - 1] * i % MOD;
    inv[top - 1] = power(fact[top - 1], MOD - 2);
    for (int i = top - 1; i > 0; i--) inv[i - 1] = inv[i] * i % MOD;
    auto choose = [&](int a, int b) -> long long {
        if (b < 0 || b > a) return 0;
        return fact[a] * inv[b] % MOD * inv[a - b] % MOD;
    };
    vector<vector<int>> links(n + m + 1);
    for (int i = 0; i < n; i++) {
        links[i].push_back(n + x[i]);
        links[n + x[i]].push_back(i);
        if (y[i] != x[i]) {
            links[i].push_back(n + y[i]);
            links[n + y[i]].push_back(i);
        }
    }
    vector<char> seen(n + m + 1, 0);
    vector<vector<long long>> parts;
    priority_queue<pair<int, int>> heap;
    for (int start = 0; start < n; start++) {
        if (seen[start]) continue;
        seen[start] = 1;
        vector<int> stack = {start};
        int vertices = 0, ends = 0;
        while (!stack.empty()) {
            int v = stack.back();
            stack.pop_back();
            vertices++;
            ends += links[v].size();
            for (int u : links[v])
                if (!seen[u]) {
                    seen[u] = 1;
                    stack.push_back(u);
                }
        }
        int edges = ends / 2;
        vector<long long> poly;
        if (edges == vertices) {
            for (int k = 0; k <= edges / 2; k++) poly.push_back(edges * choose(edges - k, k) % MOD * power(edges - k, MOD - 2) % MOD);
        } else {
            for (int k = 0; k <= (edges + 1) / 2; k++) poly.push_back(choose(edges - k + 1, k));  // viz: part
        }
        heap.push({-(int)poly.size(), (int)parts.size()});
        parts.push_back(poly);
    }
    while (heap.size() > 1) {
        int a = heap.top().second;
        heap.pop();
        int b = heap.top().second;
        heap.pop();
        vector<long long> c = times(move(parts[a]), move(parts[b]));
        heap.push({-(int)c.size(), (int)parts.size()});
        parts.push_back(move(c));
    }
    const vector<long long>& ways = parts[heap.top().second];
    long long total = 0;
    for (int k = t; k < (int)ways.size(); k++) {
        long long term = choose(k, t) * ways[k] % MOD * fact[m - k] % MOD * inv[m - n] % MOD;
        total = (total + ((k - t) % 2 ? MOD - term : term)) % MOD;  // viz: sign
    }
    return total;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m, t;
    cin >> n >> m >> t;
    vector<int> x(n), y(n);
    for (int i = 0; i < n; i++) cin >> x[i] >> y[i];
    cout << countPlans(m, x, y, t) << '\n';
    return 0;
}
