#include <bits/stdc++.h>
using namespace std;

struct Plan {
    long long solved, penalty, k;
};

Plan planReading(long long limit, const vector<int>& read, const vector<int>& solve) {
    int n = read.size();
    vector<pair<int, int>> order(n);
    for (int i = 0; i < n; i++) order[i] = {solve[i], i};
    sort(order.begin(), order.end());
    vector<int> rank(n);
    for (int i = 0; i < n; i++) rank[order[i].second] = i;
    int size = 1;
    while (size < n) size *= 2;
    vector<long long> cnt(2 * size), total(2 * size), pen(2 * size);
    Plan best{0, 0, 0};
    long long clock = 0;
    for (int k = 1; k <= n; k++) {
        clock += read[k - 1];
        int v = size + rank[k - 1];
        cnt[v] = 1;
        total[v] = pen[v] = solve[k - 1];
        for (v /= 2; v; v /= 2) {
            int a = 2 * v, b = a + 1;
            cnt[v] = cnt[a] + cnt[b];
            total[v] = total[a] + total[b];
            pen[v] = pen[a] + pen[b] + total[a] * cnt[b];
        }
        long long left = limit - clock, count = 0, used = 0, cost = 0;
        if (left < 0) break;
        v = 1;
        while (v < size) {
            v *= 2;
            if (used + total[v] <= left) {
                cost += pen[v] + used * cnt[v];
                count += cnt[v];
                used += total[v];
                v++;
            }
        }
        if (used + total[v] <= left) cost += pen[v] + used * cnt[v], count += cnt[v];
        cost += count * clock;  // viz: card
        if (count && (count > best.solved || (count == best.solved && cost < best.penalty))) best = {count, cost, k};
    }
    return best;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    long long limit;
    cin >> n >> limit;
    vector<int> read(n), solve(n);
    for (int i = 0; i < n; i++) cin >> read[i] >> solve[i];
    Plan p = planReading(limit, read, solve);
    cout << p.solved << ' ' << p.penalty << ' ' << p.k << '\n';
    return 0;
}
