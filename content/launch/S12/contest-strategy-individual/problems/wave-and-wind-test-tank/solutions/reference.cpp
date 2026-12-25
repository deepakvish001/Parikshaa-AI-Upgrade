#include <bits/stdc++.h>
using namespace std;

int mostHacks(long long h, long long budget, const vector<int>& wave, const vector<int>& wind) {
    int n = wave.size();
    vector<pair<int, int>> boats(n);
    vector<int> order(n), rank(n), sortedWind(n);
    for (int i = 0; i < n; i++) boats[i] = {wave[i], wind[i]};
    sort(boats.rbegin(), boats.rend());
    iota(order.begin(), order.end(), 0);
    sort(order.begin(), order.end(), [&](int x, int y) { return boats[x].second < boats[y].second; });
    for (int i = 0; i < n; i++) {
        rank[order[i]] = i + 1;
        sortedWind[i] = boats[order[i]].second;
    }
    int top = 1;
    while (top * 2 <= n) top *= 2;
    vector<int> tree(n + 1);
    auto kth = [&](int k) {
        int pos = 0;
        for (int step = top; step; step /= 2)
            if (pos + step <= n && tree[pos + step] < k) pos += step, k -= tree[pos];
        return sortedWind[pos];
    };
    auto cheapest = [&](int want) {
        fill(tree.begin(), tree.end(), 0);
        long long best = LLONG_MAX;
        for (int size = 0; size < n; size++) {
            int need = want - (n - size);
            long long y = need > 0 ? kth(need) + 1LL : 0;
            best = min(best, boats[size].first + 1LL + y);
            for (int i = rank[size]; i <= n; i += i & -i) tree[i]++;
        }
        return min(best, kth(want) + 1LL);  // viz: cost
    };
    int lo = 0, hi = (int)min<long long>(n, budget / h);
    while (lo < hi) {
        int mid = (lo + hi + 1) / 2;
        long long total = cheapest(mid) + h * mid;  // viz: try
        if (total <= budget) lo = mid;
        else hi = mid - 1;
    }
    return lo;
}

int main() {
    int n;
    long long h, budget;
    cin >> n >> h >> budget;
    vector<int> wave(n), wind(n);
    for (int i = 0; i < n; i++) cin >> wave[i] >> wind[i];
    cout << mostHacks(h, budget, wave, wind) << '\n';
    return 0;
}
