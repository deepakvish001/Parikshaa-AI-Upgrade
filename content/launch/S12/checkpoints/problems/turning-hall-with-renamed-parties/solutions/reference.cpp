#include <bits/stdc++.h>
using namespace std;

// Return one {d, t} after every change {l, r, v}, seats counted from 1.
vector<pair<int, int>> hallTurns(int c, const vector<int>& seats, const vector<array<int, 3>>& changes) {
    int n = seats.size();
    vector<int> diff(n), primes, lengths;
    for (int i = 0; i < n; i++) diff[i] = (seats[(i + 1) % n] - seats[i] + c) % c;
    int m = n;
    for (int p = 2; p * p <= m; p++)
        if (m % p == 0) {
            primes.push_back(p);
            while (m % p == 0) m /= p;
        }
    if (m > 1) primes.push_back(m);
    for (int p : primes)
        for (int d = n; d % p == 0;) lengths.push_back(d /= p);
    sort(lengths.begin(), lengths.end());
    lengths.erase(unique(lengths.begin(), lengths.end()), lengths.end());
    vector<int> bad(n + 1, 0), tree(n + 1, 0);  // tree: Fenwick over diff
    for (int d : lengths)
        for (int i = 0; i < n; i++) bad[d] += diff[i] != diff[(i + d) % n];
    for (int i = 1; i <= n; i++) {
        tree[i] += diff[i - 1];
        if (i + (i & -i) <= n) tree[i + (i & -i)] += tree[i];
    }
    vector<pair<int, int>> out;
    for (auto& [l, r, v] : changes) {
        pair<int, int> touched[2] = {{(l - 2 + n) % n, v}, {r - 1, c - v}};
        for (auto& [j, step] : touched) {
            int old = diff[j], now = (old + step) % c;
            for (int d : lengths) {
                int a = diff[(j + d) % n], b = diff[(j - d + n) % n];
                bad[d] += (a != now) - (a != old) + (b != now) - (b != old);  // viz: fix
            }
            diff[j] = now;
            for (int i = j + 1; i <= n; i += i & -i) tree[i] += now - old;
        }
        int best = n;
        for (int p : primes)
            for (int d = n; d % p == 0 && bad[d / p] == 0;) {
                d /= p;
                best /= p;
            }
        int t = 0;
        for (int i = best < n ? best : 0; i > 0; i &= i - 1) t += tree[i];
        out.push_back({best, t % c});  // viz: answer
    }
    return out;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, q, c;
    cin >> n >> q >> c;
    vector<int> seats(n);
    for (int& x : seats) cin >> x;
    vector<array<int, 3>> changes(q);
    for (auto& a : changes) cin >> a[0] >> a[1] >> a[2];
    for (auto& [d, t] : hallTurns(c, seats, changes)) cout << d << ' ' << t << '\n';
    return 0;
}
