#include <bits/stdc++.h>
using namespace std;

// rules: {a, b}, a before b. Fill found with the certain jobs by day; return false if there is no order.
bool certainJobs(int n, const vector<pair<int, int>>& rules, vector<int>& found) {
    vector<vector<int>> after(n + 1);
    vector<int> waiting(n + 1, 0), order, place(n + 1, 0);
    for (auto [a, b] : rules) {
        after[a].push_back(b);
        waiting[b]++;
    }
    for (int job = 1; job <= n; job++)
        if (!waiting[job]) order.push_back(job);
    for (int i = 0; i < (int)order.size(); i++)
        for (int nxt : after[order[i]])
            if (--waiting[nxt] == 0) order.push_back(nxt);
    if ((int)order.size() < n) return false;
    for (int i = 0; i < n; i++) place[order[i]] = i;
    vector<int> last(n, -1), first(n, n), low(n + 1, n);
    for (auto [a, b] : rules) {
        int i = place[a], j = place[b];
        last[j] = max(last[j], i);
        first[i] = min(first[i], j);
    }
    for (int i = n - 1; i >= 0; i--) low[i] = min(low[i + 1], last[i]);
    int reach = -1;
    for (int i = 0; i < n; i++) {
        if (reach <= i && low[i + 1] >= i) found.push_back(order[i]);  // viz: day
        reach = max(reach, first[i]);
    }
    return true;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m;
    cin >> n >> m;
    vector<pair<int, int>> rules(m);
    for (auto& [a, b] : rules) cin >> a >> b;
    vector<int> found;
    if (!certainJobs(n, rules, found)) {
        cout << -1 << '\n';
        return 0;
    }
    cout << found.size() << '\n';
    for (size_t i = 0; i < found.size(); i++) cout << found[i] << (i + 1 < found.size() ? ' ' : '\n');
    return 0;
}
