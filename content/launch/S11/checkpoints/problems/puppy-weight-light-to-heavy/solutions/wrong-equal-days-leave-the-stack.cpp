#include <bits/stdc++.h>
using namespace std;

struct Tree {
    int size = 1;
    vector<long long> live, past, lazy;
    Tree(int n) {
        while (size < n) size *= 2;
        live.assign(2 * size, 0);
        past.assign(2 * size, 0);
        lazy.assign(2 * size, 0);
    }
    void apply(int k, long long t) {
        past[k] += t * live[k];
        lazy[k] += t;
    }
    void change(int k, int lo, int hi, int pos, int value) {
        if (lo == hi) {
            live[k] = value;
            return;
        }
        apply(2 * k, lazy[k]);
        apply(2 * k + 1, lazy[k]);
        lazy[k] = 0;
        int mid = (lo + hi) / 2;
        if (pos <= mid) change(2 * k, lo, mid, pos, value);
        else change(2 * k + 1, mid + 1, hi, pos, value);
        live[k] = live[2 * k] + live[2 * k + 1];
        past[k] = past[2 * k] + past[2 * k + 1];
    }
    void tick(int k, int lo, int hi, int l, int r) {
        if (r < lo || hi < l) return;
        if (l <= lo && hi <= r) {
            apply(k, 1);
            return;
        }
        int mid = (lo + hi) / 2;
        tick(2 * k, lo, mid, l, r);
        tick(2 * k + 1, mid + 1, hi, l, r);
        past[k] = past[2 * k] + past[2 * k + 1] + lazy[k] * live[k];
    }
    long long total(int k, int lo, int hi, int l, int r) {
        if (r < lo || hi < l) return 0;
        if (l <= lo && hi <= r) return past[k];
        apply(2 * k, lazy[k]);
        apply(2 * k + 1, lazy[k]);
        lazy[k] = 0;
        int mid = (lo + hi) / 2;
        return total(2 * k, lo, mid, l, r) + total(2 * k + 1, mid + 1, hi, l, r);
    }
};

vector<long long> countRecoveries(const vector<int>& w, const vector<pair<int, int>>& queries) {
    int n = w.size();
    Tree tree(n);
    vector<vector<pair<int, int>>> asked(n);
    for (size_t i = 0; i < queries.size(); i++) asked[queries[i].second - 1].push_back({queries[i].first - 1, (int)i});
    vector<long long> answer(queries.size(), 0);
    vector<int> low, high;
    for (int j = 0; j < n; j++) {
        while (!low.empty() && w[low.back()] >= w[j]) {
            tree.change(1, 0, n - 1, low.back(), 0);
            low.pop_back();
        }
        low.push_back(j);
        tree.change(1, 0, n - 1, j, 1);
        while (!high.empty() && w[high.back()] <= w[j]) high.pop_back();
        int start = high.empty() ? 0 : high.back() + 1;
        high.push_back(j);
        tree.tick(1, 0, n - 1, start, j);  // viz: day
        for (auto& question : asked[j]) answer[question.second] = tree.total(1, 0, n - 1, question.first, j);
    }
    return answer;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, q;
    cin >> n >> q;
    vector<int> w(n);
    for (int& value : w) cin >> value;
    vector<pair<int, int>> queries(q);
    for (auto& [l, r] : queries) cin >> l >> r;
    for (long long value : countRecoveries(w, queries)) cout << value << '\n';
    return 0;
}
