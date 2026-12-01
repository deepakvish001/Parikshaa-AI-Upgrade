#include <bits/stdc++.h>
using namespace std;

// Worked example 3: one doctor, patients waiting. Patient i needs t minutes and has
// an urgency weight w. Minimise the sum of w * (minute the patient is done).
// Exchange argument: i goes before j when t_i * w_j < t_j * w_i (the ratio t / w,
// compared without division). Checked against every order.
unsigned long long seed = 31;
int rnd(int lo, int hi) {
    seed = (seed * 1103515245ULL + 12345ULL) % 2147483648ULL;
    return lo + (int)(seed % (unsigned long long)(hi - lo + 1));
}

long long cost(const vector<array<int, 2>>& p, const vector<int>& order) {  // p[i] = {t, w}
    long long clock = 0, sum = 0;
    for (int i : order) { clock += p[i][0]; sum += clock * p[i][1]; }
    return sum;
}

vector<int> byRatio(const vector<array<int, 2>>& p) {
    vector<int> order(p.size());
    iota(order.begin(), order.end(), 0);
    stable_sort(order.begin(), order.end(), [&](int i, int j) {
        return (long long)p[i][0] * p[j][1] < (long long)p[j][0] * p[i][1];
    });
    return order;
}

long long bestOfAll(const vector<array<int, 2>>& p) {
    vector<int> order(p.size());
    iota(order.begin(), order.end(), 0);
    long long best = LLONG_MAX;
    do best = min(best, cost(p, order));
    while (next_permutation(order.begin(), order.end()));
    return best;
}

int main() {
    vector<array<int, 2>> p = {{4, 1}, {2, 3}, {6, 5}, {1, 1}, {3, 6}, {5, 2}, {2, 2}};  // {t, w}
    vector<int> order = byRatio(p);
    cout << "ratio order:";
    for (int i : order) cout << " P" << i + 1;
    cout << "\ncost by ratio t / w: " << cost(p, order) << "\n";

    vector<int> o2(p.size());
    iota(o2.begin(), o2.end(), 0);
    stable_sort(o2.begin(), o2.end(), [&](int i, int j) { return p[i][0] < p[j][0]; });
    cout << "cost by shortest t first: " << cost(p, o2) << "\n";
    iota(o2.begin(), o2.end(), 0);
    stable_sort(o2.begin(), o2.end(), [&](int i, int j) { return p[i][1] > p[j][1]; });
    cout << "cost by biggest w first: " << cost(p, o2) << "\n";
    cout << "best of all 5040 orders: " << bestOfAll(p) << "\n";

    int tests = 500, same = 0;
    for (int k = 0; k < tests; k++) {
        int n = rnd(1, 7);
        vector<array<int, 2>> r(n);
        for (auto& x : r) x = {rnd(1, 9), rnd(1, 9)};
        if (cost(r, byRatio(r)) == bestOfAll(r)) same++;
    }
    cout << "random tests: " << same << " of " << tests << " match brute force\n";
}
