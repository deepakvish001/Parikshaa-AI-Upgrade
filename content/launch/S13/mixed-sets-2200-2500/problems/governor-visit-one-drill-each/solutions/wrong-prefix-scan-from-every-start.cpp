#include <bits/stdc++.h>
using namespace std;

struct Company {
    long long w;
    vector<pair<int, int>> drills;
};

struct Tree {
    int size = 1;
    vector<long long> total, top;
    explicit Tree(int need) {
        while (size < need) size *= 2;
        total.assign(2 * size, 0);
        top.assign(2 * size, 0);
    }
    void add(int day, long long change) {
        int p = day + size;
        total[p] += change;
        top[p] = max(0LL, total[p]);
        for (p /= 2; p >= 1; p /= 2) {
            total[p] = total[2 * p] + total[2 * p + 1];
            top[p] = max(top[2 * p], total[2 * p] + top[2 * p + 1]);
        }
    }
};

// Return the largest value of a visit, or 0 when staying at home is best.
long long bestVisit(int days, long long fee, const vector<Company>& companies) {
    vector<vector<pair<int, int>>> starts(days + 1);
    for (int c = 0; c < (int)companies.size(); c++)
        for (auto [a, b] : companies[c].drills) starts[a].push_back({b, c});
    Tree tree(days + 2);
    vector<int> first(companies.size(), days + 1), second(companies.size(), days + 1);
    long long best = 0;
    for (int left = days; left >= 1; left--) {
        tree.add(left, -fee);
        for (auto [b, c] : starts[left]) {
            long long w = companies[c].w;
            int r1 = first[c], r2 = second[c];
            if (b < r1) {
                tree.add(b, w);
                tree.add(r1, -2 * w);
                tree.add(r2, w);
            } else if (b < r2) {
                tree.add(b, -w);
                tree.add(r2, w);
            }
            first[c] = min(b, r1), second[c] = min(max(b, r1), r2);  // viz: drill
        }
        if (starts[left].empty()) continue;
        long long sum = 0;
        for (int day = left; day <= days; day++) {
            sum += tree.total[day + tree.size];
            if (sum > best) best = sum;
        }
    }
    return best;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int days, m;
    long long fee;
    cin >> days >> fee >> m;
    vector<Company> companies(m);
    for (auto& company : companies) {
        int k;
        cin >> company.w >> k;
        company.drills.resize(k);
        for (auto& [a, b] : company.drills) cin >> a >> b;
    }
    cout << bestVisit(days, fee, companies) << '\n';
    return 0;
}
