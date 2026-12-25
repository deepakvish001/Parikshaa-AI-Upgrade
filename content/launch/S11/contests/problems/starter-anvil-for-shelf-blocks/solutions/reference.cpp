#include <bits/stdc++.h>
using namespace std;

// plans holds {l, r}. Return one answer per plan.
vector<long long> lightestAnvils(const vector<int>& w, const vector<pair<int, int>>& plans) {
    vector<int> values(w.begin(), w.end());
    sort(values.begin(), values.end());
    values.erase(unique(values.begin(), values.end()), values.end());
    int size = values.size();
    struct Node { int left, right, cnt; long long tot; };
    vector<Node> t(1, {0, 0, 0, 0});
    t.reserve(w.size() * 18 + 5);
    vector<int> roots(1, 0);
    for (int value : w) {
        int at = lower_bound(values.begin(), values.end(), value) - values.begin();
        int old = roots.back(), lo = 0, hi = size - 1;
        roots.push_back(t.size());
        while (true) {
            Node node = t[old];
            node.cnt++;
            node.tot += value;
            int self = t.size();
            t.push_back(node);
            if (lo == hi) break;
            int mid = (lo + hi) / 2;
            if (at <= mid) { t[self].left = self + 1; old = node.left; hi = mid; }
            else { t[self].right = self + 1; old = node.right; lo = mid + 1; }
        }
    }
    vector<long long> answers;
    for (auto [l, r] : plans) {
        int ra = roots[l - 1], rb = roots[r];
        long long total = t[rb].tot - t[ra].tot, start = 0, power = 0;
        while (true) {
            int k = upper_bound(values.begin(), values.end(), power) - values.begin();
            long long got = 0;
            int c = 0, a = ra, b = rb, lo = 0, hi = size - 1;
            while (k > 0) {
                if (k >= hi + 1) { got += t[b].tot - t[a].tot; c += t[b].cnt - t[a].cnt; break; }
                int mid = (lo + hi) / 2;
                if (k <= mid + 1) { a = t[a].left; b = t[b].left; hi = mid; }
                else {
                    got += t[t[b].left].tot - t[t[a].left].tot;
                    c += t[t[b].left].cnt - t[t[a].left].cnt;
                    a = t[a].right; b = t[b].right; lo = mid + 1;
                }
            }  // viz: grow
            if (start + got > power) { power = start + got; continue; }
            if (got == total) break;
            int need = c + 1;
            a = ra, b = rb, lo = 0, hi = size - 1;
            while (lo < hi) {
                int mid = (lo + hi) / 2, here = t[t[b].left].cnt - t[t[a].left].cnt;
                if (need <= here) { a = t[a].left; b = t[b].left; hi = mid; }
                else { need -= here; a = t[a].right; b = t[b].right; lo = mid + 1; }
            }
            start += values[lo] - power;
            power = values[lo];
        }
        answers.push_back(start);
    }
    return answers;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, q;
    cin >> n >> q;
    vector<int> w(n);
    for (int& x : w) cin >> x;
    vector<pair<int, int>> plans(q);
    for (auto& p : plans) cin >> p.first >> p.second;
    for (long long x : lightestAnvils(w, plans)) cout << x << '\n';
    return 0;
}
