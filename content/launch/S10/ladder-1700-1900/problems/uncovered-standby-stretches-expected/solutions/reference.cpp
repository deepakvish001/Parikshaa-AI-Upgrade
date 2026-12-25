#include <bits/stdc++.h>
using namespace std;

const long long M = 998244353;

long long power(long long b, long long e) {
    long long out = 1;
    for (; e; e >>= 1, b = b * b % M)
        if (e & 1) out = out * b % M;
    return out;
}

long long expectedStretches(int days, const vector<array<int, 3>>& pilots) {
    vector<long long> chance(101), back(101, 0);
    long long inv100 = power(100, M - 2);
    for (int p = 0; p <= 100; p++) chance[p] = p * inv100 % M;
    for (int p = 1; p <= 100; p++) back[p] = 100 * power(p, M - 2) % M;
    vector<array<int, 3>> events = {{1, 0, 0}};
    for (auto [l, r, p] : pilots) {
        events.push_back({l, 1, p});
        if (r < days) events.push_back({r + 1, -1, p});
    }
    sort(events.begin(), events.end());
    long long total = 0, previous = 0, product = 1;
    int zeros = 0;
    size_t i = 0;
    while (i < events.size()) {
        int day = events[i][0], sure = 0;
        long long started = 1;
        while (i < events.size() && events[i][0] == day) {
            int kind = events[i][1], p = events[i][2];
            if (kind == 1) {
                if (p == 0) {
                    zeros++;
                    sure++;
                } else {
                    product = product * chance[p] % M;
                    started = started * chance[p] % M;
                }
            } else if (kind == -1) {
                if (p == 0) zeros--;
                else product = product * back[p] % M;
            }
            i++;
        }
        long long now = zeros ? 0 : product;
        long long both = sure ? 0 : previous * started % M;
        total = (total + now - both + M) % M;  // viz: day
        previous = now;
    }
    return total;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int days, n;
    cin >> days >> n;
    vector<array<int, 3>> pilots(n);
    for (auto& [l, r, p] : pilots) cin >> l >> r >> p;
    cout << expectedStretches(days, pilots) << '\n';
    return 0;
}
