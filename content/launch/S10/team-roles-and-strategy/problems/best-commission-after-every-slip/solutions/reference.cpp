#include <bits/stdc++.h>
using namespace std;

// slip i says: d[i] is the last usable slot, p[i] the commission. Return the n best totals.
vector<long long> bestAfterEach(const vector<int>& d, const vector<int>& p) {
    int n = d.size();
    vector<int> due(n), order(n), place(n), upto(n + 1, 0);
    for (int i = 0; i < n; i++) {
        due[i] = min(d[i], n);
        order[i] = i;
        upto[due[i]]++;
    }
    for (int x = 1; x <= n; x++) upto[x] += upto[x - 1];
    stable_sort(order.begin(), order.end(), [&](int a, int b) { return due[a] < due[b]; });
    for (int k = 0; k < n; k++) place[order[k]] = k;
    int size = 1;
    while (size < n) size *= 2;
    const long long none = LLONG_MAX;
    vector<int> low(2 * size, 1000000000), lazy(2 * size, 0);
    vector<long long> cheap(2 * size, none);
    for (int x = 1; x <= n; x++) low[size + x - 1] = x;
    for (int v = size - 1; v > 0; v--) low[v] = min(low[2 * v], low[2 * v + 1]);
    auto shift = [&](int x, int delta) {
        int v = size + x - 1;
        low[v] += delta;
        lazy[v] += delta;
        while (v > 1) {
            if (!(v & 1)) {
                low[v + 1] += delta;
                lazy[v + 1] += delta;
            }
            v >>= 1;
            low[v] = min(low[2 * v], low[2 * v + 1]) + lazy[v];
        }
    };
    auto put = [&](int k, long long key) {
        int v = size + k;
        cheap[v] = key;
        for (v >>= 1; v > 0; v >>= 1) cheap[v] = min(cheap[2 * v], cheap[2 * v + 1]);
    };
    long long total = 0;
    vector<long long> answers;
    for (int i = 0; i < n; i++) {
        total += p[i];
        put(place[i], p[i] * 100000LL + i);
        shift(due[i], -1);
        if (low[1] < 0) {
            int v = 1, want = 0;
            while (v < size) {
                want -= lazy[v];
                v *= 2;
                if (low[v] >= want) v++;
            }
            long long best = none;
            for (int l = size, r = size + upto[v - size + 1]; l < r; l >>= 1, r >>= 1) {
                if (l & 1) best = min(best, cheap[l++]);
                if (r & 1) best = min(best, cheap[--r]);
            }
            int out = best % 100000;
            total -= p[out];
            put(place[out], none);
            shift(due[out], 1);
        }
        answers.push_back(total);  // viz: slip
    }
    return answers;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<int> d(n), p(n);
    for (int i = 0; i < n; i++) cin >> d[i] >> p[i];
    for (long long x : bestAfterEach(d, p)) cout << x << '\n';
    return 0;
}
