#include <bits/stdc++.h>
using namespace std;

long long ropeTriples(int n, const vector<int>& a) {
    const int V = 4096, W = 531441;
    vector<long long> many(V, 0);
    for (int x : a) many[x]++;
    vector<int> three(V, 0);
    for (int x = 1; x < V; x++) three[x] = three[x >> 1] * 3 + (x & 1);
    // table[w]: digit 0 or 2 of w fixes a bit to 0 or 1, digit 1 leaves it free
    vector<int> table(W, 0);
    for (int x = 0; x < V; x++) table[2 * three[x]] = (int)many[x];
    for (int step = 1; step < W; step *= 3)
        for (int at = 0; at < W; at += 3 * step)
            for (int i = at; i < at + step; i++) table[i + step] = table[i] + table[i + 2 * step];
    vector<int> tags;
    long long total = 0, ones = 0, twos = 0;
    for (int x = 0; x < V; x++) {
        if (many[x] == 0) continue;
        tags.push_back(x);
        total += twos * many[x];
        twos += ones * many[x];
        ones += many[x];
    }
    for (size_t i = 0; i < tags.size(); i++) {
        long long fa = many[tags[i]], flat = 0;
        int code = three[tags[i]];
        for (size_t j = i + 1; j < tags.size(); j++) {
            long long fc = many[tags[j]];
            for (size_t b = i + 1; b < j && tags.size() < 300; b++)
                if (((tags[i] ^ tags[b]) & (tags[j] ^ tags[b])) == 0) flat += fc * many[tags[b]];
        }
        total -= fa * flat;  // viz: tag
    }
    return total;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<int> a(n);
    for (int& x : a) cin >> x;
    cout << ropeTriples(n, a) << '\n';
    return 0;
}
