#include <bits/stdc++.h>
using namespace std;

struct Node {
    int left, right, count;
    long long sum;
};
static Node t[2000000];
int used = 0;

int add(int old, int lo, int hi, int pos, int value) {
    int id = ++used;
    t[id] = t[old];
    t[id].count++;
    t[id].sum += value;
    if (lo < hi) {
        int mid = (lo + hi) / 2;
        if (pos <= mid) t[id].left = add(t[old].left, lo, mid, pos, value);
        else t[id].right = add(t[old].right, mid + 1, hi, pos, value);
    }
    return id;
}

int kth(int a, int b, int size, int k) {
    int lo = 0, hi = size - 1;
    while (lo < hi) {
        int mid = (lo + hi) / 2;
        int here = t[t[b].left].count - t[t[a].left].count;
        if (k < here) {
            a = t[a].left, b = t[b].left, hi = mid;
        } else {
            k -= here;
            a = t[a].right, b = t[b].right, lo = mid + 1;
        }
    }
    return lo;
}

pair<int, long long> below(int a, int b, int size, int x) {
    if (x >= size) return {t[b].count - t[a].count, t[b].sum - t[a].sum};
    int lo = 0, hi = size - 1, count = 0;
    long long sum = 0;
    while (lo < hi) {
        int mid = (lo + hi) / 2;
        if (x <= mid) {
            a = t[a].left, b = t[b].left, hi = mid;
        } else {
            count += t[t[b].left].count - t[t[a].left].count;
            sum += t[t[b].left].sum - t[t[a].left].sum;
            a = t[a].right, b = t[b].right, lo = mid + 1;
        }
    }
    return {count, sum};
}

// requests are {l, r, k}, 1-based. Return a list of {count, sum}.
vector<pair<int, long long>> clippedTotals(int n, const vector<int>& a, const vector<array<int, 3>>& requests) {
    vector<int> vals(a.begin(), a.end());
    sort(vals.begin(), vals.end());
    vals.erase(unique(vals.begin(), vals.end()), vals.end());
    int size = vals.size();
    vector<int> root(n + 1, 0);
    for (int i = 0; i < n; i++) {
        int pos = lower_bound(vals.begin(), vals.end(), a[i]) - vals.begin();
        root[i + 1] = add(root[i], 0, size - 1, pos, a[i]);
    }
    vector<pair<int, long long>> answers;
    for (auto& request : requests) {
        int k = request[2];
        int before = root[request[0] - 1], upto = root[request[1]];
        int c = request[1] - request[0] + 1;
        int h = (c + 1) / 2;
        auto at = [&](int i) { return (long long)vals[kth(before, upto, size, i)]; };
        long long m = at(h - 1);
        int low = 0, high = h - 1;
        while (low < high) {
            int mid = (low + high) / 2;  // viz: find
            if (m - at(mid) <= at(mid + h - 1) - m) high = mid;
            else low = mid + 1;
        }
        long long d = at(low + h - 1) - m;
        if (low > 0) d = std::min(d, m - at(low - 1));
        long long reach = k * d;
        long long from = m - reach, to = m + reach;
        int x = upper_bound(vals.begin(), vals.end(), from) - vals.begin();
        int y = lower_bound(vals.begin(), vals.end(), to) - vals.begin();
        if (y < x) y = x;
        auto first = below(before, upto, size, x);
        auto last = below(before, upto, size, y);
        answers.push_back({last.first - first.first, last.second - first.second});  // viz: done
    }
    return answers;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, q;
    cin >> n >> q;
    vector<int> a(n);
    for (int& x : a) cin >> x;
    vector<array<int, 3>> requests(q);
    for (auto& r : requests) cin >> r[0] >> r[1] >> r[2];
    for (auto& answer : clippedTotals(n, a, requests)) cout << answer.first << ' ' << answer.second << '\n';
    return 0;
}
