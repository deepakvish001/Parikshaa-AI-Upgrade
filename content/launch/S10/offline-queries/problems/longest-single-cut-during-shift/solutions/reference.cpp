#include <bits/stdc++.h>
using namespace std;

// cut i runs from starts[i] to ends[i]; shift j is ls[j]..rs[j].
vector<int> worstCuts(const vector<int>& starts, const vector<int>& ends, const vector<int>& ls, const vector<int>& rs) {
    int n = starts.size(), q = ls.size();
    vector<pair<int, int>> byStart, byEnd;
    for (int i = 0; i < n; i++) {
        byStart.push_back({starts[i], ends[i]});
        byEnd.push_back({ends[i], starts[i]});
    }
    sort(byStart.begin(), byStart.end());
    sort(byEnd.begin(), byEnd.end());
    vector<int> onlyStarts(n), onlyEnds(n), reach(n + 1, 0), early(n + 1, 10000000);
    for (int i = 0; i < n; i++) {
        onlyStarts[i] = byStart[i].first;
        onlyEnds[i] = byEnd[i].first;
        reach[i + 1] = max(reach[i], byStart[i].second);
    }
    for (int i = n - 1; i >= 0; i--) early[i] = min(early[i + 1], byEnd[i].second);
    vector<int> tree(n + 1, 0), answer(q, 0), order(q);
    iota(order.begin(), order.end(), 0);
    sort(order.begin(), order.end(), [&](int a, int b) { return ls[a] > ls[b]; });
    int used = n;
    for (int j : order) {
        int l = ls[j], r = rs[j];
        while (used > 0 && byStart[used - 1].first >= l) {
            used--;
            int s = byStart[used].first, e = byStart[used].second;
            int i = lower_bound(onlyEnds.begin(), onlyEnds.end(), e) - onlyEnds.begin() + 1;  // viz: add
            for (; i <= n; i += i & -i) tree[i] = max(tree[i], e - s);
        }
        int best = 0;
        for (int i = upper_bound(onlyEnds.begin(), onlyEnds.end(), r) - onlyEnds.begin(); i > 0; i -= i & -i) best = max(best, tree[i]);
        int left = min(reach[upper_bound(onlyStarts.begin(), onlyStarts.end(), l) - onlyStarts.begin()], r) - l;  // viz: left
        int right = r - max(early[lower_bound(onlyEnds.begin(), onlyEnds.end(), r) - onlyEnds.begin()], l);
        answer[j] = max({best, left, right, 0});  // viz: ask
    }
    return answer;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, q;
    cin >> n >> q;
    vector<int> starts(n), ends(n), ls(q), rs(q);
    for (int i = 0; i < n; i++) cin >> starts[i] >> ends[i];
    for (int i = 0; i < q; i++) cin >> ls[i] >> rs[i];
    for (int x : worstCuts(starts, ends, ls, rs)) cout << x << '\n';
    return 0;
}
