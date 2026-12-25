#include <bits/stdc++.h>
using namespace std;

// jobs[j] is {1, i, e, 0} or {2, l, r, x}. Return the answers of the type 2 jobs.
vector<long long> runGears(long long m, const vector<long long>& gears, const vector<array<long long, 4>>& jobs) {
    long long phi = m, rest = m;
    for (long long p = 2; p * p <= rest; p++) {
        if (rest % p != 0) continue;
        while (rest % p == 0) rest /= p;
        phi -= phi / p;
    }
    if (rest > 1) phi -= phi / rest;
    auto cut = [phi](long long v) { return v < phi ? v : v % phi + phi; };
    int size = 1;
    while (size < (int)gears.size()) size *= 2;
    vector<long long> tree(2 * size, cut(1));
    for (size_t i = 0; i < gears.size(); i++) tree[size + i] = cut(gears[i]);
    for (int i = size - 1; i > 0; i--) {
        tree[i] = cut(tree[2 * i] * tree[2 * i + 1]);  // viz: build
    }
    vector<long long> out;
    for (auto& job : jobs) {
        if (job[0] == 1) {
            int i = size + job[1] - 1;
            tree[i] = cut(job[2]);
            while (i > 1) {
                i /= 2;
                tree[i] = cut(tree[2 * i] * tree[2 * i + 1]);  // viz: change
            }
        } else {
            long long power = cut(1);
            for (int lo = size + job[1] - 1, hi = size + job[2]; lo < hi; lo /= 2, hi /= 2) {
                if (lo & 1) power = cut(power * tree[lo++]);
                if (hi & 1) power = cut(power * tree[--hi]);
            }
            long long value = 1 % m, base = job[3];
            while (power > 0) {
                if (power & 1) value = value * base % m;
                base = base * base % m;
                power >>= 1;
            }
            out.push_back(value);  // viz: ask
        }
    }
    return out;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    long long m;
    int n, q;
    cin >> m >> n >> q;
    vector<long long> gears(n);
    for (auto& e : gears) cin >> e;
    vector<array<long long, 4>> jobs(q, {0, 0, 0, 0});
    for (auto& job : jobs) {
        cin >> job[0] >> job[1] >> job[2];
        if (job[0] == 2) cin >> job[3];
    }
    for (long long value : runGears(m, gears, jobs)) cout << value << '\n';
    return 0;
}
