#include <bits/stdc++.h>
using namespace std;

long long leastNoise(int n, int k, const vector<int>& patrol) {
    vector<int> value(n + 1, 0);
    for (int i = 1; i <= n; i++) value[i] = patrol[i - 1];
    vector<long long> count(n + 1, 0), total(n + 1, 0), best(n + 1, LLONG_MAX / 4), fresh;
    best[0] = 0;
    int left = 1, right = 0;
    long long noise = 0;
    auto push = [&](int at, bool front) {
        int v = value[at];
        noise += front ? total[v] - count[v] * at : count[v] * at - total[v];
        count[v]++;
        total[v] += at;
        noise = (int)noise;
    };
    auto pop = [&](int at, bool front) {
        int v = value[at];
        count[v]--;
        total[v] -= at;
        noise -= front ? total[v] - count[v] * at : count[v] * at - total[v];
    };
    function<void(int, int, int, int)> solve = [&](int low, int high, int fromCut, int toCut) {
        if (low > high) return;
        int end = (low + high) / 2, top = min(end - 1, toCut), start = fromCut + 1;
        while (left > start) push(--left, true);
        while (right < end) push(++right, false);
        while (left < start) pop(left++, true);
        while (right > end) pop(right--, false);
        long long found = LLONG_MAX;
        int where = fromCut;
        for (int cut = fromCut;; cut++) {
            if (best[cut] + noise < found) {
                found = best[cut] + noise;
                where = cut;
            }
            if (cut == top) break;
            pop(left++, true);
        }
        fresh[end] = found;  // viz: cell
        solve(low, end - 1, fromCut, where);
        solve(end + 1, high, where, toCut);
    };
    for (int layer = 1; layer <= k; layer++) {
        fresh.assign(n + 1, LLONG_MAX / 4);
        solve(layer, n, layer - 1, n - 1);
        best = fresh;
    }
    return best[n];
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, k;
    cin >> n >> k;
    vector<int> patrol(n);
    for (int& x : patrol) cin >> x;
    cout << leastNoise(n, k, patrol) << '\n';
    return 0;
}
