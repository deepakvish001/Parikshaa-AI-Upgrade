#include <bits/stdc++.h>
using namespace std;

// a[1..n] are the colour sets, queries holds {l, r}. Return one count a query.
vector<int> shadeCounts(int n, const vector<int>& a, const vector<pair<int, int>>& queries) {
    vector<int> slow;
    vector<char> used(1 << 20, 0);
    for (auto [l, r] : queries) {
        vector<int> here, nxt, found;
        for (int i = l; i <= r; i++) {
            nxt.assign(1, a[i]);
            for (int s : here)
                if ((s | a[i]) != nxt.back()) nxt.push_back(s | a[i]);
            here.swap(nxt);
            for (int s : here)
                if (!used[s]) {
                    used[s] = 1;
                    found.push_back(s);
                }
        }
        slow.push_back(found.size());
        for (int s : found) used[s] = 0;
    }
    return slow;
    vector<vector<pair<int, int>>> asked(n + 1);
    for (int k = 0; k < (int)queries.size(); k++) asked[queries[k].second].push_back({queries[k].first, k});
    vector<int> best(1 << 20, 0), tree(n + 1, 0), answer(queries.size());
    int shades = 0;
    vector<pair<int, int>> ending, grown;
    for (int r = 1; r <= n; r++) {
        grown.assign(1, {a[r], r});
        for (auto [shade, start] : ending)
            if ((shade | a[r]) != grown.back().first) grown.push_back({shade | a[r], start});
        ending.swap(grown);
        for (auto [shade, start] : ending) {
            int old = best[shade];
            if (start <= old) continue;
            best[shade] = start;
            if (old) {
                for (int i = old; i <= n; i += i & -i) tree[i]--;
            } else {
                shades++;
            }
            for (int i = start; i <= n; i += i & -i) tree[i]++;
        }
        for (auto [l, k] : asked[r]) {  // viz: end
            int total = shades;
            for (int i = l - 1; i > 0; i &= i - 1) total -= tree[i];
            answer[k] = total;  // viz: ask
        }
    }
    return answer;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, q;
    cin >> n >> q;
    vector<int> a(n + 1, 0);
    for (int i = 1; i <= n; i++) cin >> a[i];
    vector<pair<int, int>> queries(q);
    for (auto& p : queries) cin >> p.first >> p.second;
    for (int x : shadeCounts(n, a, queries)) cout << x << '\n';
    return 0;
}
