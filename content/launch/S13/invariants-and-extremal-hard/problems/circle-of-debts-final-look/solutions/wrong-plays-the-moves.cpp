#include <bits/stdc++.h>
using namespace std;

long long floorDiv(long long p, long long s) {
    return p >= 0 ? p / s : -((-p + s - 1) / s);
}

// the number of pairs i < j with values[i] < values[j]
long long risingPairs(const vector<long long>& values) {
    vector<long long> sorted(values);
    sort(sorted.begin(), sorted.end());
    vector<int> tree(values.size() + 1, 0);
    long long total = 0;
    for (long long v : values) {
        int at = lower_bound(sorted.begin(), sorted.end(), v) - sorted.begin();
        for (int i = at; i > 0; i &= i - 1) total += tree[i];
        for (int i = at + 1; i < (int)tree.size(); i += i & -i) tree[i]++;
    }
    return total;
}

// Return the number of moves and the final numbers.
pair<long long, vector<long long>> lastCircle(const vector<int>& a) {
    int n = a.size();
    if (n > 0) {
        vector<long long> card(a.begin(), a.end());
        vector<int> todo;
        for (int i = 0; i < n; i++) todo.push_back(i);
        long long count_moves = 0;
        while (!todo.empty()) {
            int i = todo.back();
            todo.pop_back();
            long long v = card[i];
            if (v >= 0) continue;
            card[i] = -v;
            for (int j : {(i + 1) % n, (i + n - 1) % n}) {
                card[j] += v;
                todo.push_back(j);
            }
            count_moves++;
        }
        return {count_moves, card};
    }
    vector<long long> prefix(n);
    long long whole = 0;
    for (int i = 0; i < n; i++) prefix[i] = whole += a[i];
    vector<long long> order(prefix), rest(n);
    sort(order.begin(), order.end());
    long long moves = -risingPairs(prefix), quotients = 0;
    for (int i = 0; i < n; i++) {
        long long q = floorDiv(order[i], whole);
        moves += q * (2 * i - n + 1);
        quotients += q;
        rest[i] = order[i] - q * whole;
    }
    moves += risingPairs(rest);
    sort(rest.begin(), rest.end());
    vector<long long> result;
    long long before = 0;
    for (int j = 0; j <= n; j++) {
        long long t = j + quotients - 1;
        long long q = floorDiv(t, n);
        long long value = rest[t - q * n] + q * whole;
        if (j) result.push_back(value - before);  // viz: card
        before = value;
    }
    return {moves, result};
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<int> a(n);
    for (int& v : a) cin >> v;
    auto [moves, result] = lastCircle(a);
    cout << moves << '\n';
    for (long long v : result) cout << v << ' ';
    cout << '\n';
    return 0;
}
