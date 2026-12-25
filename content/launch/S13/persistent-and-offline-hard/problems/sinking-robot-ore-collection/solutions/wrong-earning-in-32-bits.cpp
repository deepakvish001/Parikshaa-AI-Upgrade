#include <bits/stdc++.h>
using namespace std;

// samples[i] = {t, x, d, v}. Return the largest earning.
long long bestEarning(int c, const vector<array<int, 4>>& samples) {
    vector<array<int, 4>> items = samples;
    sort(items.begin(), items.end(), [](const array<int, 4>& a, const array<int, 4>& b) {
        return a[2] != b[2] ? a[2] < b[2] : a[0] < b[0];
    });
    const int n = items.size(), W = 100001;
    const long long NONE = -4000000000000000LL;
    vector<long long> gain(n, 0), best(n, 0), top(W + 1, NONE);
    // walks to a larger place; the place is x or, for walks to the left, W - x
    auto sweep = [&](const vector<int>& line, int mid, bool flip) {
        for (int i : line) {
            int place = flip ? W - items[i][1] : items[i][1];
            if (i < mid) {
                long long value = best[i] + (long long)c * place;
                for (int k = place; k <= W; k += k & -k) top[k] = max(top[k], value);
            } else {
                long long value = NONE;
                for (int k = place; k > 0; k -= k & -k) value = max(value, top[k]);
                gain[i] = max(gain[i], value - (long long)c * place);
            }
        }
        for (int i : line) {
            if (i >= mid) continue;
            for (int k = flip ? W - items[i][1] : items[i][1]; k <= W; k += k & -k) top[k] = NONE;
        }
    };
    // ahead: the items lo..hi-1 by t - x, behind: by t + x
    function<void(int, int, const vector<int>&, const vector<int>&)> solve =
        [&](int lo, int hi, const vector<int>& ahead, const vector<int>& behind) {
            if (hi - lo == 1) {
                best[lo] = gain[lo] + items[lo][3];  // viz: take
                return;
            }
            int mid = (lo + hi) / 2;
            vector<int> a[2], b[2];
            for (int i : ahead) a[i >= mid].push_back(i);
            for (int i : behind) b[i >= mid].push_back(i);
            solve(lo, mid, a[0], b[0]);
            sweep(ahead, mid, false);
            sweep(behind, mid, true);
            solve(mid, hi, a[1], b[1]);
        };
    vector<int> ahead(n), behind(n);
    for (int i = 0; i < n; i++) ahead[i] = behind[i] = i;
    stable_sort(ahead.begin(), ahead.end(), [&](int i, int j) { return items[i][0] - items[i][1] < items[j][0] - items[j][1]; });
    stable_sort(behind.begin(), behind.end(), [&](int i, int j) { return items[i][0] + items[i][1] < items[j][0] + items[j][1]; });
    solve(0, n, ahead, behind);
    int answer = 0;
    for (long long b : best) answer = max(answer, (int)b);
    return answer;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, c;
    cin >> n >> c;
    vector<array<int, 4>> samples(n);
    for (auto& s : samples) cin >> s[0] >> s[1] >> s[2] >> s[3];
    cout << bestEarning(c, samples) << '\n';
    return 0;
}
