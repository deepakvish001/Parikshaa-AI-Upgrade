#include <bits/stdc++.h>
using namespace std;

static long long paired(vector<pair<long long, long long>>& group) {
    sort(group.rbegin(), group.rend());
    vector<long long> keys;
    for (auto& g : group) keys.push_back(g.second);
    sort(keys.begin(), keys.end());
    int k = keys.size();
    vector<int> tree(k + 1, 0);
    long long total = 0;
    for (auto& [reach, d] : group) {
        int upto = upper_bound(keys.begin(), keys.end(), reach - d) - keys.begin();
        int found = 0;
        for (int i = upto; i > 0; i -= i & -i) found += tree[i];
        total += found;
        for (int i = lower_bound(keys.begin(), keys.end(), d) - keys.begin() + 1; i <= k; i += i & -i) tree[i]++;  // viz: meet
    }
    return total;
}

long long countPairs(int n, const vector<long long>& r, const vector<array<int, 3>>& edges) {
    vector<vector<pair<int, int>>> near(n + 1);
    for (auto& e : edges) {
        near[e[0]].push_back({e[1], e[2]});
        near[e[1]].push_back({e[0], e[2]});
    }
    vector<char> gone(n + 1, 0);
    vector<int> size(n + 1, 0), up(n + 1, 0), roots{1};
    long long answer = 0;
    while (!roots.empty()) {
        int root = roots.back();
        roots.pop_back();
        vector<int> order{root};
        up[root] = 0;
        for (size_t h = 0; h < order.size(); h++) {
            int at = order[h];
            for (auto& [to, w] : near[at])
                if (to != up[at] && !gone[to]) { up[to] = at; order.push_back(to); }
        }
        for (int at : order) size[at] = 1;
        for (int i = (int)order.size() - 1; i > 0; i--) size[up[order[i]]] += size[order[i]];
        int middle = root;
        for (int i = (int)order.size() - 1; i >= 0; i--)
            if (size[order[i]] * 2 >= (int)order.size()) { middle = order[i]; break; }
        gone[middle] = 1;
        vector<pair<long long, long long>> all{{r[middle], 0}};
        for (auto& [first, length] : near[middle]) {
            if (gone[first]) continue;
            vector<pair<long long, long long>> part;
            vector<array<int, 3>> stack{{first, middle, length}};
            while (!stack.empty()) {
                auto [at, back, d] = stack.back();
                stack.pop_back();
                part.push_back({r[at], d});
                for (auto& [to, w] : near[at])
                    if (to != back && !gone[to]) stack.push_back({to, at, d + w});
            }
            all.insert(all.end(), part.begin(), part.end());
            answer -= paired(part);
            roots.push_back(first);
        }
        answer += paired(all);
    }
    return answer;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<long long> r(n + 1, 0);
    for (int i = 1; i <= n; i++) cin >> r[i];
    vector<array<int, 3>> edges(n - 1);
    for (auto& e : edges) cin >> e[0] >> e[1] >> e[2];
    cout << countPairs(n, r, edges) << '\n';
    return 0;
}
