#include <bits/stdc++.h>
using namespace std;

// questions[i] = {l, r, x}, 1-based. Return the greatest length for each.
vector<long long> threadLengths(int n, const vector<int>& spool, const vector<array<int, 3>>& questions) {
    vector<int> values(spool);
    sort(values.begin(), values.end());
    values.erase(unique(values.begin(), values.end()), values.end());
    int top = (int)values.size() - 1;
    struct Node { int left, right; long long total; };
    vector<Node> t(1, {0, 0, 0});
    t.reserve(n * 18 + 2);
    vector<int> roots(1, 0);
    for (int s : spool) {
        int at = (int)(lower_bound(values.begin(), values.end(), s) - values.begin());
        int old = roots.back(), lo = 0, hi = top;
        roots.push_back((int)t.size());
        while (true) {
            Node now = t[old];
            now.total += s;
            if (lo == hi) {
                t.push_back(now);
                break;
            }
            int mid = (lo + hi) / 2, child = (int)t.size() + 1;
            if (at <= mid) {
                old = now.left;
                now.left = child;
                hi = mid;
            } else {
                old = now.right;
                now.right = child;
                lo = mid + 1;
            }
            t.push_back(now);
        }
    }
    vector<long long> out;
    for (auto [l, r, x] : questions) {
        long long length = x;
        for (int round = 0; round < 3; round++) {
            int last = (int)(upper_bound(values.begin(), values.end(), length) - values.begin()) - 1;
            int a = roots[l - 1], b = roots[r];
            long long small = 0;
            if (last >= top) {
                small = t[b].total - t[a].total;
            } else if (last >= 0) {
                int lo = 0, hi = top;
                while (lo < hi) {
                    int mid = (lo + hi) / 2;
                    if (last <= mid) {
                        a = t[a].left, b = t[b].left, hi = mid;
                    } else {
                        small += t[t[b].left].total - t[t[a].left].total;
                        a = t[a].right, b = t[b].right, lo = mid + 1;
                    }
                }
                small += t[b].total - t[a].total;
            }
            if (x + small == length) break;
            length = x + small;  // viz: grow
        }
        out.push_back(length);  // viz: done
    }
    return out;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, q;
    cin >> n >> q;
    vector<int> spool(n);
    for (int& s : spool) cin >> s;
    vector<array<int, 3>> questions(q);
    for (auto& a : questions) cin >> a[0] >> a[1] >> a[2];
    for (long long v : threadLengths(n, spool, questions)) cout << v << '\n';
    return 0;
}
