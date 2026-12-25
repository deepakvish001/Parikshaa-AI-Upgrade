#include <bits/stdc++.h>
using namespace std;

// cut i runs from starts[i] to ends[i]; window j is ls[j]..rs[j].
vector<long long> nestedPairs(const vector<int>& starts, const vector<int>& ends, const vector<int>& ls, const vector<int>& rs) {
    int n = starts.size(), q = ls.size();
    vector<int> sortedEnds = ends, seen(n + 1, 0), order(q);
    sort(sortedEnds.begin(), sortedEnds.end());
    vector<long long> pairs(n + 1, 0), answer(q, 0);
    vector<pair<int, int>> cuts;
    for (int i = 0; i < n; i++) cuts.push_back({starts[i], ends[i]});
    sort(cuts.rbegin(), cuts.rend());
    iota(order.begin(), order.end(), 0);
    sort(order.begin(), order.end(), [&](int a, int b) { return ls[a] > ls[b]; });
    int used = 0;
    for (int j : order) {
        while (used < n && cuts[used].first >= ls[j]) {
            int pos = lower_bound(sortedEnds.begin(), sortedEnds.end(), cuts[used].second) - sortedEnds.begin() + 1;
            int inner = 0;
            for (int i = pos - 1; i > 0; i -= i & -i) inner += seen[i];
            for (int i = pos; i <= n; i += i & -i) {  // viz: cut
                seen[i] += 1;
                pairs[i] += inner;
            }
            used++;
        }
        long long total = 0;
        for (int i = upper_bound(sortedEnds.begin(), sortedEnds.end(), rs[j]) - sortedEnds.begin(); i > 0; i -= i & -i) total += pairs[i];
        answer[j] = total;  // viz: ask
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
    for (long long x : nestedPairs(starts, ends, ls, rs)) cout << x << '\n';
    return 0;
}
