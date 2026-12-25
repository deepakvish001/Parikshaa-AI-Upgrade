#include <bits/stdc++.h>
using namespace std;

// forward[i] is where phone i forwards (forward[0] is unused). queries are {u, t}.
vector<int> sharedRings(const vector<int>& forward, const vector<pair<int, long long>>& queries) {
    int n = (int)forward.size() - 1, q = queries.size();
    vector<int> waiting(n + 1, 0), peeled, size(n + 1, 1);
    for (int i = 1; i <= n; i++) waiting[forward[i]]++;
    for (int i = 1; i <= n; i++)
        if (!waiting[i]) peeled.push_back(i);
    for (size_t at = 0; at < peeled.size(); at++) {
        int y = forward[peeled[at]];
        if (--waiting[y] == 0) peeled.push_back(y);
    }
    vector<vector<int>> children(n + 1), asked(n + 1), levels(n + 1);
    for (int x : peeled) {
        size[forward[x]] += size[x];
        children[forward[x]].push_back(x);
    }
    for (int i = 0; i < q; i++) asked[queries[i].first].push_back(i);
    vector<int> depth(n + 1, 0), key(n + 1, 0), tin(n + 1, 0), path(n + 1, 0), nodeAt, target(q, 0);
    vector<char> done(n + 1, 0);
    int groups = 0;
    for (int start = 1; start <= n; start++) {
        if (waiting[start] == 0 || done[start]) continue;
        vector<int> ring{start};
        while (forward[ring.back()] != start) ring.push_back(forward[ring.back()]);
        int length = ring.size();
        for (int x : ring) done[x] = 1;
        for (int place = 0; place < length; place++) {
            vector<int> stack{ring[place]};
            while (!stack.empty()) {
                int x = stack.back();
                stack.pop_back();
                int d = depth[x];
                tin[x] = nodeAt.size();
                nodeAt.push_back(x);
                levels[d].push_back(tin[x]);
                path[d] = x;
                key[x] = groups + ((place - d) % length + length) % length;  // viz: visit
                for (int i : asked[x])
                    if (queries[i].second < d) target[i] = path[d - queries[i].second];
                for (int c : children[x]) {
                    depth[c] = d + 1;
                    stack.push_back(c);
                }
            }
        }
        groups += length;
    }
    vector<vector<int>> same(groups);
    for (const auto& level : levels)
        for (int moment : level) same[key[nodeAt[moment]]].push_back(depth[nodeAt[moment]]);
    vector<int> answers(q);
    for (int i = 0; i < q; i++) {
        int u = queries[i].first, here;
        long long t = queries[i].second;
        int d = depth[u];
        if (t < d) {
            int v = target[i];
            const vector<int>& level = levels[d];
            here = lower_bound(level.begin(), level.end(), tin[v] + size[v]) - lower_bound(level.begin(), level.end(), tin[v]);
        } else {
            const vector<int>& list = same[key[u]];
            here = upper_bound(list.begin(), list.end(), (int)min<long long>(t, n)) - list.begin();
        }
        answers[i] = here;  // viz: answer
    }
    return answers;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, q;
    cin >> n >> q;
    vector<int> forward(n + 1, 0);
    for (int i = 1; i <= n; i++) cin >> forward[i];
    vector<pair<int, long long>> queries(q);
    for (auto& query : queries) cin >> query.first >> query.second;
    for (int answer : sharedRings(forward, queries)) cout << answer << '\n';
    return 0;
}
