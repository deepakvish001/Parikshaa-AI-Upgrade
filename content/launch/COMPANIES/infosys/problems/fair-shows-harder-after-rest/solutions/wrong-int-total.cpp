#include <bits/stdc++.h>
using namespace std;

// d and c have n values. Return the largest total of coins.
long long maxCoins(int n, long long L, long long H, int G, const vector<long long>& d, const vector<long long>& c) {
    vector<long long> keys = d;
    sort(keys.begin(), keys.end());
    keys.erase(unique(keys.begin(), keys.end()), keys.end());
    int size = 1;
    while (size < (int)keys.size()) size *= 2;
    vector<long long> tree(2 * size, 0), best(n, 0);
    long long answer = 0;
    for (int i = 0; i < n; i++) {
        int j = i - G - 1;
        if (j >= 0) {
            int node = lower_bound(keys.begin(), keys.end(), d[j]) - keys.begin() + size;
            for (; node && tree[node] < best[j]; node /= 2) tree[node] = best[j];
        }
        int lo = lower_bound(keys.begin(), keys.end(), d[i] - H) - keys.begin() + size;
        int hi = upper_bound(keys.begin(), keys.end(), d[i] - L) - keys.begin() + size;
        long long top = 0;
        for (; lo < hi; lo /= 2, hi /= 2) {
            if (lo & 1) top = std::max(top, tree[lo++]);
            if (hi & 1) top = std::max(top, tree[--hi]);
        }
        best[i] = top + c[i];  // viz: show
        answer = std::max(answer, best[i]);
    }
    return (int)answer;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, G;
    long long L, H;
    cin >> n >> L >> H >> G;
    vector<long long> d(n), c(n);
    for (int i = 0; i < n; i++) cin >> d[i] >> c[i];
    cout << maxCoins(n, L, H, G, d, c) << '\n';
    return 0;
}
