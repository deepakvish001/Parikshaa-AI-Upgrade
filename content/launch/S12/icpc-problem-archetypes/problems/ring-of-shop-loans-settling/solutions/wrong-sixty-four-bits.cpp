#include <bits/stdc++.h>
using namespace std;

// a has the n balances. Return the number of moves (or -1); it can pass 64 bits.
__int128 countMoves(int n, const vector<long long>& a) {
    long long total = 0;
    bool allZero = true;
    for (long long x : a) {
        total += x;
        if (x != 0) allZero = false;
    }
    if (total <= 0) return allZero ? 0 : -1;
    vector<long long> prefix(n), q(n), r(n);
    long long running = 0;
    for (int i = 0; i < n; i++) {
        running += a[i];
        prefix[i] = running;
        r[i] = ((running % total) + total) % total;
        q[i] = (running - r[i]) / total;
    }
    __int128 moves = 0, before = 0;
    sort(q.begin(), q.end());
    for (int k = 0; k < n; k++) {
        moves += (__int128)q[k] * k - before;
        before += q[k];
    }
    vector<long long> rs = r, values = prefix;
    sort(rs.begin(), rs.end());
    sort(values.begin(), values.end());
    vector<int> tree(n + 1, 0);
    auto add = [&](int i) {
        for (; i <= n; i += i & -i) tree[i]++;
    };
    auto below = [&](int i) {
        int c = 0;
        for (i--; i > 0; i &= i - 1) c += tree[i];
        return c;
    };
    for (int i = 0; i < n; i++) {
        long long rem = ((values[i] % total) + total) % total;
        int rank = lower_bound(rs.begin(), rs.end(), rem) - rs.begin() + 1;
        moves += below(rank);  // viz: up
        add(rank);
    }
    fill(tree.begin(), tree.end(), 0);
    for (int i = 0; i < n; i++) {
        int rank = lower_bound(values.begin(), values.end(), prefix[i]) - values.begin() + 1;
        moves -= below(rank);  // viz: order
        add(rank);
    }
    return (__int128)(long long)moves;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<long long> a(n);
    for (auto& x : a) cin >> x;
    __int128 moves = countMoves(n, a);
    if (moves < 0) {
        cout << -1 << '\n';
        return 0;
    }
    string digits;
    do {
        digits.push_back(char('0' + (int)(moves % 10)));
        moves /= 10;
    } while (moves > 0);
    reverse(digits.begin(), digits.end());
    cout << digits << '\n';
    return 0;
}
