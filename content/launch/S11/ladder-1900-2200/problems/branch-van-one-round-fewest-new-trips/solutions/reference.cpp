#include <bits/stdc++.h>
using namespace std;

struct Sets {
    vector<int> p;
    Sets(int n) : p(n + 1) { for (int i = 0; i <= n; i++) p[i] = i; }
    int root(int x) { while (p[x] != x) x = p[x] = p[p[x]]; return x; }
};

// from[i] -> to[i] are the transfers. Return the extra trips as {start, end} pairs.
vector<pair<int, int>> addTrips(int n, const vector<int>& from, const vector<int>& to) {
    vector<int> balance(n + 1, 0);
    vector<char> used(n + 1, 0);
    Sets sets(n);
    for (size_t i = 0; i < from.size(); i++) {
        balance[from[i]]++;
        balance[to[i]]--;
        used[from[i]] = used[to[i]] = 1;
        sets.p[sets.root(from[i])] = sets.root(to[i]);
    }
    vector<int> index(n + 1, -1), some;
    vector<vector<int>> needStart, needEnd;
    for (int x = 1; x <= n; x++) {
        if (!used[x]) continue;
        int root = sets.root(x);
        if (index[root] < 0) {
            index[root] = some.size();
            some.push_back(x);
            needStart.emplace_back();
            needEnd.emplace_back();
        }
        for (int k = balance[x]; k < 0; k++) needStart[index[root]].push_back(x);
        for (int k = 0; k < balance[x]; k++) needEnd[index[root]].push_back(x);
    }
    int groups = some.size();
    vector<pair<int, int>> extra;
    if (groups > 1) {
        for (int i = 0; i < groups; i++) {
            int nxt = (i + 1) % groups;
            int a = some[i], b = some[nxt];
            if (!needStart[i].empty()) a = needStart[i].back(), needStart[i].pop_back();
            if (!needEnd[nxt].empty()) b = needEnd[nxt].back(), needEnd[nxt].pop_back();
            extra.push_back({a, b});  // viz: ring
        }
    }
    vector<int> starts, ends;
    for (int i = 0; i < groups; i++) {
        starts.insert(starts.end(), needStart[i].begin(), needStart[i].end());
        ends.insert(ends.end(), needEnd[i].begin(), needEnd[i].end());
    }
    for (size_t i = 0; i < starts.size(); i++) extra.push_back({starts[i], ends[i]});  // viz: pair
    return extra;
}

int main() {
    int n, m;
    cin >> n >> m;
    vector<int> from(m), to(m);
    for (int i = 0; i < m; i++) cin >> from[i] >> to[i];
    auto extra = addTrips(n, from, to);
    cout << extra.size() << '\n';
    for (auto& e : extra) cout << e.first << ' ' << e.second << '\n';
    return 0;
}
