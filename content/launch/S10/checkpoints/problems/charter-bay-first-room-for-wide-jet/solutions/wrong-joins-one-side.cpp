#include <bits/stdc++.h>
using namespace std;

// s is the row at minute 0, a the departures, (x[j], k[j]) the questions. Return the minutes.
vector<int> firstRoom(const string& s, const vector<int>& a, const vector<int>& x, const vector<int>& k) {
    int n = s.size(), q = x.size();
    typedef pair<int, int> Ask;
    typedef priority_queue<Ask, vector<Ask>, greater<Ask>> Heap;
    vector<int> parent(n + 2), sz(n + 2, 1), open(n + 2, 0), answer(q, -1);
    vector<Heap> waiting(n + 2);
    for (int v = 0; v < n + 2; v++) parent[v] = v;
    for (int j = 0; j < q; j++) waiting[x[j]].push({k[j], j});
    auto root_of = [&](int v) {
        while (parent[v] != v) v = parent[v] = parent[parent[v]];
        return v;
    };
    auto openStand = [&](int v, int t) {
        open[v] = 1;
        int root = v;
        for (int side : {v - 1, v + 1}) {
            if (!open[side]) continue;
            int other = root_of(side);
            if (sz[other] > sz[root]) std::swap(root, other);
            parent[other] = root;
            sz[root] += sz[other];
            if (side < v) {
                if (waiting[other].size() > waiting[root].size()) waiting[root].swap(waiting[other]);
                while (!waiting[other].empty()) {
                    waiting[root].push(waiting[other].top());
                    waiting[other].pop();
                }
                break;
            }
            if (waiting[other].size() > waiting[root].size()) waiting[root].swap(waiting[other]);
            while (!waiting[other].empty()) {
                waiting[root].push(waiting[other].top());
                waiting[other].pop();
            }
        }
        Heap& heap = waiting[root];
        while (!heap.empty() && heap.top().first <= sz[root]) {
            answer[heap.top().second] = t;
            heap.pop();
        }
    };
    for (int v = 1; v <= n; v++)
        if (s[v - 1] == '0') openStand(v, 0);  // viz: open
    for (int t = 1; t <= (int)a.size(); t++) openStand(a[t - 1], t);  // viz: leave
    return answer;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m, q;
    string s;
    cin >> n >> m >> q >> s;
    vector<int> a(m), x(q), k(q);
    for (int& v : a) cin >> v;
    for (int j = 0; j < q; j++) cin >> x[j] >> k[j];
    vector<int> answer = firstRoom(s, a, x, k);
    for (int j = 0; j < q; j++) cout << answer[j] << (j + 1 < q ? ' ' : '\n');
    return 0;
}
