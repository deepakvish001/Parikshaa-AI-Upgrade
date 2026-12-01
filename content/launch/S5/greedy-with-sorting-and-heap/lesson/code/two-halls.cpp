#include <bits/stdc++.h>
using namespace std;

// 2n students sit an exam in hall A or hall B, exactly n in each.
// Student i pays a[i] to reach A and b[i] to reach B. Minimise the total.
// Key: a - b, "how much I save by going to A". Sort by it; the first n go to A.
unsigned long long seed = 404;
int rnd(int lo, int hi) {
    seed = (seed * 1103515245ULL + 12345ULL) % 2147483648ULL;
    return lo + (int)(seed % (unsigned long long)(hi - lo + 1));
}

long long greedySplit(vector<array<int, 2>> s) {  // {a, b}
    stable_sort(s.begin(), s.end(), [](const array<int, 2>& x, const array<int, 2>& y) {
        return x[0] - x[1] < y[0] - y[1];  // the (a - b) key; values here are small
    });
    long long total = 0;
    int n = s.size() / 2;
    for (int i = 0; i < 2 * n; i++) total += i < n ? s[i][0] : s[i][1];
    return total;
}

long long bruteSplit(const vector<array<int, 2>>& s) {
    int m = s.size();
    long long best = LLONG_MAX;
    for (int mask = 0; mask < (1 << m); mask++) {
        if (__builtin_popcount(mask) != m / 2) continue;
        long long total = 0;
        for (int i = 0; i < m; i++) total += (mask >> i & 1) ? s[i][0] : s[i][1];
        best = min(best, total);
    }
    return best;
}

int main() {
    vector<array<int, 2>> s = {{30, 50}, {70, 40}, {35, 5}, {20, 60}, {80, 30}, {55, 50}};
    vector<int> idx(s.size());
    iota(idx.begin(), idx.end(), 0);
    stable_sort(idx.begin(), idx.end(), [&](int x, int y) { return s[x][0] - s[x][1] < s[y][0] - s[y][1]; });
    for (int k = 0; k < (int)idx.size(); k++) {
        int i = idx[k];
        cout << "S" << i + 1 << " a " << s[i][0] << " b " << s[i][1] << " key " << s[i][0] - s[i][1]
             << " -> hall " << (k < (int)idx.size() / 2 ? 'A' : 'B') << "\n";
    }
    cout << "greedy total: " << greedySplit(s) << ", best of all splits: " << bruteSplit(s) << "\n";

    vector<array<int, 2>> byA = s;  // a wrong key: the smallest a goes to A
    stable_sort(byA.begin(), byA.end(), [](const array<int, 2>& x, const array<int, 2>& y) { return x[0] < y[0]; });
    long long wrong = 0;
    for (int i = 0; i < 6; i++) wrong += i < 3 ? byA[i][0] : byA[i][1];
    cout << "sorting by a alone: " << wrong << "\n";

    int tests = 2000, same = 0;
    for (int k = 0; k < tests; k++) {
        int m = 2 * rnd(1, 6);
        vector<array<int, 2>> r(m);
        for (auto& x : r) x = {rnd(1, 99), rnd(1, 99)};
        if (greedySplit(r) == bruteSplit(r)) same++;
    }
    cout << "random tests: " << same << " of " << tests << " match brute force\n";
}
