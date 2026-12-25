#include <bits/stdc++.h>
using namespace std;

// a[1..n] is the row (a[0] is not used). Return the swaps as pairs of slots.
vector<pair<int, int>> sortStones(int n, const vector<int>& a) {
    vector<int> after = a, before(n + 1, 0), oddOnly, evenOnly;
    for (int slot = 1; slot <= n; slot++) before[after[slot]] = slot;
    vector<pair<int, int>> swaps, joins;
    vector<char> seen(n + 1, 0), done(n + 1, 0);
    for (int start = 1; start <= n; start++) {
        if (seen[start]) continue;
        int odds = 0, size = 0;
        for (int x = start; !seen[x]; x = after[x]) {
            seen[x] = 1;
            odds += x % 2;
            size++;
        }
        if (size > 1 && odds == size) oddOnly.push_back(start);
        if (size > 1 && odds == 0) evenOnly.push_back(start);
    }
    size_t both = min(oddOnly.size(), evenOnly.size());
    for (size_t i = 0; i < max(oddOnly.size(), evenOnly.size()); i++) {
        if (i < both) joins.push_back({oddOnly[i], evenOnly[i]});
        else if (i < oddOnly.size()) joins.push_back({oddOnly[i], 2});
        else joins.push_back({evenOnly[i], 1});
    }
    for (auto [u, v] : joins) {
        int p = before[u], r = before[v];
        swaps.push_back({p, r});  // viz: join
        after[p] = v;
        after[r] = u;
        before[v] = p;
        before[u] = r;
    }
    for (int start = 1; start <= n; start++) {
        if (done[start]) continue;
        int cnt[2] = {0, 0};
        for (int x = start; !done[x]; x = after[x]) {
            done[x] = 1;
            cnt[x % 2]++;
        }
        int y = start, size = cnt[0] + cnt[1];
        while (size > 1) {
            int x = before[y];
            if (size == 2 || (x % 2 != y % 2 && cnt[x % 2] >= 2)) {
                int w = before[x];
                swaps.push_back({w, x});  // viz: home
                after[w] = y;
                before[y] = w;
                cnt[x % 2]--;
                size--;
            } else {
                y = x;
            }
        }
    }
    return swaps;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<int> a(n + 1, 0);
    for (int i = 1; i <= n; i++) cin >> a[i];
    auto swaps = sortStones(n, a);
    cout << swaps.size() << '\n';
    for (auto [i, j] : swaps) cout << i << ' ' << j << '\n';
    return 0;
}
