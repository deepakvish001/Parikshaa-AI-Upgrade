#include <bits/stdc++.h>
using namespace std;

// w[i] is the weight of bead i + 1. Return the number of balanced necklaces.
long long balancedPaths(int n, const vector<int>& w, const vector<pair<int, int>>& links) {
    vector<vector<int>> near(n + 1);
    for (auto [u, v] : links) {
        near[u].push_back(v);
        near[v].push_back(u);
    }
    vector<char> removed(n + 1, 0);
    vector<int> parent(n + 1, 0), size(n + 1, 0), most(n + 1, 0);
    vector<long long> total(n + 1, 0);
    typedef vector<pair<int, long long>> Items;
    auto pairsOf = [](Items& items, int middle) {
        sort(items.begin(), items.end());
        vector<long long> sums;
        sums.reserve(items.size());
        for (auto& it : items) sums.push_back(it.second);
        sort(sums.begin(), sums.end());
        int m = sums.size();
        vector<int> tree(m + 1, 0);
        long long found = 0;
        int seen = 0;
        for (auto [big, sum] : items) {
            long long least = 2LL * big + middle - sum + 1;
            int below = lower_bound(sums.begin(), sums.end(), least) - sums.begin();
            int smaller = 0;
            for (int i = below; i > 0; i &= i - 1) smaller += tree[i];
            found += seen - smaller;
            for (int i = lower_bound(sums.begin(), sums.end(), sum) - sums.begin() + 1; i <= m; i += i & -i) tree[i]++;
            seen++;
        }
        return found;
    };
    long long answer = 0;
    vector<int> todo = {1};
    while (!todo.empty()) {
        int start = todo.back();
        todo.pop_back();
        parent[start] = 0;
        vector<int> order = {start};
        for (size_t i = 0; i < order.size(); i++) {
            int v = order[i];
            for (int x : near[v])
                if (x != parent[v] && !removed[x]) {
                    parent[x] = v;
                    order.push_back(x);
                }
        }
        for (int v : order) size[v] = 1;
        int middle = 0;
        for (int i = order.size() - 1; i >= 0; i--) {
            int v = order[i];
            if (!middle && 2 * size[v] >= (int)order.size()) middle = v;
            if (parent[v]) size[parent[v]] += size[v];
        }
        removed[middle] = 1;
        int own = w[middle - 1];
        Items everything = {{own, own}};
        for (int first : near[middle]) {
            if (removed[first]) continue;
            vector<int> branch = {first};
            parent[first] = middle;
            most[first] = std::max(own, w[first - 1]);
            total[first] = (long long)own + w[first - 1];
            Items items;
            for (size_t i = 0; i < branch.size(); i++) {
                int v = branch[i];
                items.push_back({most[v], total[v]});
                for (int x : near[v])
                    if (x != parent[v] && !removed[x]) {
                        parent[x] = v;
                        most[x] = std::max(most[v], w[x - 1]);
                        total[x] = total[v] + w[x - 1];
                        branch.push_back(x);
                    }
            }
            everything.insert(everything.end(), items.begin(), items.end());
            answer -= pairsOf(items, own);
            todo.push_back(first);
        }
        answer += pairsOf(everything, own);  // viz: middle
    }
    return answer;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<int> w(n);
    for (int& x : w) cin >> x;
    vector<pair<int, int>> links(n - 1);
    for (auto& [u, v] : links) cin >> u >> v;
    cout << balancedPaths(n, w, links) << '\n';
    return 0;
}
