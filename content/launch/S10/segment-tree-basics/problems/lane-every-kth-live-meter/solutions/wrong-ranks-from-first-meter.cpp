#include <bits/stdc++.h>
using namespace std;

// events[j] = {1, i, 0} switch meter i, {2, i, x} new reading, {3, l, r} walk.
vector<long long> inspectionTotals(int k, const vector<int>& reading, const vector<array<int, 3>>& events) {
    int n = reading.size(), size = 1;
    while (size < n) size *= 2;
    vector<int> cnt(2 * size, 0), value(reading), live(n, 1);
    vector<array<long long, 6>> sums(2 * size, array<long long, 6>{});
    auto pull = [&](int node) {
        int left = 2 * node, shift = cnt[left] % k;
        cnt[node] = cnt[left] + cnt[left + 1];
        for (int j = 0; j < k; j++) {
            int t = (j + shift) % k;
            sums[node][t] = sums[left][t] + sums[left + 1][j];
        }
    };
    auto setLeaf = [&](int i) {
        cnt[size + i] = live[i];
        sums[size + i][0] = live[i] ? value[i] : 0;
    };
    for (int i = 0; i < n; i++) setLeaf(i);
    for (int node = size - 1; node > 0; node--) pull(node);
    vector<long long> answers;
    for (const auto& e : events) {
        if (e[0] != 3) {
            int i = e[1] - 1;
            if (e[0] == 1) live[i] ^= 1;
            else value[i] = e[2];
            setLeaf(i);
            for (int node = (size + i) / 2; node > 0; node /= 2) pull(node);
            continue;
        }
        vector<int> first, last;
        int skipped = 0;
        for (int i = 0; i < e[1] - 1; i++) skipped += live[i];
        for (int lo = e[1] - 1 + size, hi = e[2] + size; lo < hi; lo /= 2, hi /= 2) {
            if (lo & 1) first.push_back(lo++);
            if (hi & 1) last.push_back(--hi);
        }
        first.insert(first.end(), last.rbegin(), last.rend());
        int before = skipped;
        long long total = 0;
        for (int node : first) {
            total += sums[node][(k - 1 - before % k + k) % k];  // viz: take
            before += cnt[node];
        }
        answers.push_back(total);
    }
    return answers;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, q, k;
    cin >> n >> q >> k;
    vector<int> reading(n);
    for (int& x : reading) cin >> x;
    vector<array<int, 3>> events(q);
    for (auto& e : events) cin >> e[0] >> e[1] >> e[2];
    for (long long x : inspectionTotals(k, reading, events)) cout << x << '\n';
    return 0;
}
