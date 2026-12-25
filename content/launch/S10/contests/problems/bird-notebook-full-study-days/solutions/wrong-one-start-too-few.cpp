#include <bits/stdc++.h>
using namespace std;

static const int HALF = 1 << 17;
static long long top_[2 * HALF], extra_[2 * HALF];

static void addRange(int v, int lo, int hi, int l, int r, long long value) {
    if (r <= lo || hi <= l) return;
    if (l <= lo && hi <= r) {
        top_[v] += value;
        extra_[v] += value;
        return;
    }
    int mid = (lo + hi) / 2;
    addRange(2 * v, lo, mid, l, r, value);
    addRange(2 * v + 1, mid, hi, l, r, value);
    top_[v] = (top_[2 * v] > top_[2 * v + 1] ? top_[2 * v] : top_[2 * v + 1]) + extra_[v];
}

static long long highest(int v, int lo, int hi, int l, int r) {
    if (r <= lo || hi <= l) return LLONG_MIN / 4;
    if (l <= lo && hi <= r) return top_[v];
    int mid = (lo + hi) / 2;
    long long a = highest(2 * v, lo, mid, l, r), b = highest(2 * v + 1, mid, hi, l, r);
    return (a > b ? a : b) + extra_[v];
}

static void place(int at, long long value) {
    int x = HALF + at;
    top_[x] = value;
    for (x >>= 1; x; x >>= 1) top_[x] = (top_[2 * x] > top_[2 * x + 1] ? top_[2 * x] : top_[2 * x + 1]) + extra_[x];
}
// need[s] and worth[s] for kinds s from 1; seen[0..n-1]. Return {score, days}.
pair<long long, long long> bestDays(int n, int L, long long C, const vector<int>& need, const vector<long long>& worth, const vector<int>& seen) {
    const long long scale = 1 << 18;
    for (int x = 0; x < 2 * HALF; x++) top_[x] = LLONG_MIN / 4, extra_[x] = 0;
    vector<vector<int>> places(need.size(), vector<int>(1, 0));
    long long best = 0;
    for (int i = 1; i <= n; i++) {
        int s = seen[i - 1];
        place(i - 1, best - C * scale - 1);
        vector<int>& at = places[s];
        at.push_back(i);
        int have = (int)at.size() - 2, k = need[s];
        if (k <= have + 1) addRange(1, 0, HALF, at[have + 1 - k], at[have + 2 - k], worth[s] * scale);  // viz: gain
        if (k <= have) addRange(1, 0, HALF, at[have - k], at[have + 1 - k], -worth[s] * scale);  // viz: lose
        best = highest(1, 0, HALF, max(0, min(i - 1, i - L + 1)), i);  // viz: day
    }
    long long score = (best + scale - 1) >> 18;
    return {score, score * scale - best};
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m, L;
    long long C;
    cin >> n >> m >> L >> C;
    vector<int> need(m + 1, 0), seen(n);
    vector<long long> worth(m + 1, 0);
    for (int s = 1; s <= m; s++) cin >> need[s];
    for (int s = 1; s <= m; s++) cin >> worth[s];
    for (int& s : seen) cin >> s;
    auto [score, days] = bestDays(n, L, C, need, worth, seen);
    cout << score << ' ' << days << '\n';
    return 0;
}
