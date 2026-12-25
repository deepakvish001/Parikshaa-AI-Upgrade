#include <bits/stdc++.h>
using namespace std;

// Holds steps at 0..n-1; a node keeps the sum of its steps and the smallest prefix sum in it.
struct Tree {
    int size = 1;
    vector<long long> total, least;

    explicit Tree(const vector<long long>& steps) {
        while (size < (int)steps.size()) size *= 2;
        total.assign(2 * size, 0);
        for (size_t i = 0; i < steps.size(); i++) total[size + i] = steps[i];
        least = total;
        for (int x = size - 1; x; x--) pull(x);
    }

    void pull(int x) {
        total[x] = total[2 * x] + total[2 * x + 1];
        least[x] = min(least[2 * x], total[2 * x] + least[2 * x + 1]);
    }

    void add(int at, long long by) {
        int x = size + at;
        total[x] += by;
        least[x] += by;
        for (x /= 2; x; x /= 2) pull(x);
    }

    long long minUpTo(int at) const {  // smallest prefix sum that ends at 0..at
        int x = size + at;
        long long best = total[x];
        for (; x > 1; x /= 2) {
            if (x & 1) best = min(least[x - 1], total[x - 1] + best);
        }
        return best;
    }

    long long minFrom(int at) const {  // smallest prefix sum that ends at 'at' or later
        int x = size + at;
        long long before = 0, run = total[x], best = run;
        for (; x > 1; x /= 2) {
            if (x & 1) {
                before += total[x - 1];
            } else {
                best = min(best, run + least[x + 1]);
                run += total[x + 1];
            }
        }
        return before + best;
    }
};

// a[i], u[i] and p[i] belong to day i + 1. Return the largest income.
long long bestIncome(int n, int D, const vector<int>& a, const vector<int>& u, const vector<int>& p) {
    vector<long long> ends(a.begin(), a.end()), starts(n, 0);
    for (int i = D + 1; i < n; i++) starts[i] = -a[i - D - 1];
    Tree endTree(ends), startTree(starts);  // A[r] - S[r] and S[l-1] - A[l-D-1]
    vector<int> order(n);
    iota(order.begin(), order.end(), 0);
    sort(order.begin(), order.end(), [&](int x, int y) { return p[x] > p[y]; });
    long long income = 0;
    for (int day : order) {
        long long room = endTree.minFrom(day) + startTree.minUpTo(day);
        long long sold = min((long long)u[day], room);
        income += sold * p[day];  // viz: day
        if (sold == 0) continue;
        endTree.add(day, -sold);
        if (day + 1 < n) startTree.add(day + 1, sold);
    }
    return income;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, D;
    cin >> n >> D;
    vector<int> a(n), u(n), p(n);
    for (int& x : a) cin >> x;
    for (int& x : u) cin >> x;
    for (int& x : p) cin >> x;
    cout << bestIncome(n, D, a, u, p) << '\n';
    return 0;
}
