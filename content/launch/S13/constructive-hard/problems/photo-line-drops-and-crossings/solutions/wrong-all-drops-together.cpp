#include <bits/stdc++.h>
using namespace std;

// counts from the right: e[j] <= j, sum k, and d places with e[j] < e[j + 1]; empty if impossible
vector<int> makeCounts(int n, int d, long long k) {
    int other = n - 1 - d;
    bool up = d <= other;
    int few = min(1, min(d, other)), many = n - 1 - few;
    if (min(d, other) > 1) few = 0, many = 0;
    vector<int> low = {0}, high = {0};
    auto add = [&](bool rises) {
        low.push_back(rises ? low.back() + 1 : 0);
        high.push_back(rises ? (int)high.size() : high.back());
    };
    for (int group = 0; group <= few; group++) {
        int steps = many / (few + 1) + (group < many % (few + 1));
        while (steps--) add(!up);
        if (group < few) add(up);
    }
    if ((int)low.size() < n) {
        for (int i = 0; i < other; i++) add(false);
        for (int i = 0; i < d; i++) add(true);
    }
    auto total = [&](int t) {
        long long s = 0;
        for (int j = 0; j < n; j++) s += min(low[j] + t, high[j]);
        return s;
    };
    if (k < total(0) || k > total(n)) return {};
    int good = 0, bad = n + 1;
    while (bad - good > 1) {
        int t = (good + bad) / 2;
        if (total(t) <= k) good = t;
        else bad = t;
    }
    long long rest = k - total(good);
    vector<int> e(n), order(n);
    for (int j = 0; j < n; j++) {
        e[j] = min(low[j] + good, high[j]);
        order[j] = j;
    }
    stable_sort(order.begin(), order.end(), [&](int a, int b) { return e[a] > e[b]; });
    vector<int> raised = e;
    for (int j : order) {
        if (rest > 0 && e[j] < high[j]) {
            raised[j]++;
            rest--;
        }
    }
    return raised;
}

// Return the ranks from left to right, or an empty vector if there is no such line.
vector<int> photoLine(int n, int d, long long k) {
    vector<int> e = makeCounts(n, d, k), line;
    if (e.empty()) return line;
    vector<int> tree(n + 1);
    for (int i = 1; i <= n; i++) tree[i] = i & -i;
    int top = 1;
    while (top * 2 <= n) top *= 2;
    for (int j = n - 1; j >= 0; j--) {
        int rank = 0, skip = e[j];
        for (int step = top; step > 0; step /= 2) {
            if (rank + step <= n && tree[rank + step] <= skip) {
                rank += step;
                skip -= tree[rank];
            }
        }
        rank++;
        line.push_back(rank);  // viz: player
        for (int i = rank; i <= n; i += i & -i) tree[i]--;
    }
    return line;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, d;
    long long k;
    cin >> n >> d >> k;
    vector<int> line = photoLine(n, d, k);
    if (line.empty()) cout << -1;
    for (int x : line) cout << x << ' ';
    cout << '\n';
    return 0;
}
