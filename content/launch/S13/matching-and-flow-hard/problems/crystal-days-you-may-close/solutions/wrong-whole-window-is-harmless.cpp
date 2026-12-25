#include <bits/stdc++.h>
using namespace std;

// windows[i] = {l, r} of a crystal. Return M and a string of n characters '0' and '1'.
pair<int, string> closableDays(int n, const vector<pair<int, int>>& windows) {
    int m = windows.size();
    vector<vector<int>> opens(n + 2);
    for (int i = 0; i < m; i++) opens[windows[i].first].push_back(i);
    vector<int> grows(n + 1, -1);  // the crystal of each day, -1 for an empty day
    priority_queue<pair<int, int>, vector<pair<int, int>>, greater<pair<int, int>>> ready;
    for (int day = 1; day <= n; day++) {
        for (int i : opens[day]) ready.push({windows[i].second, i});
        while (!ready.empty() && ready.top().first < day) ready.pop();
        if (!ready.empty()) {
            grows[day] = ready.top().second;  // viz: grow
            ready.pop();
        }
    }
    vector<pair<int, int>> busy;
    for (int d = 1; d <= n; d++)
        if (grows[d] >= 0) busy.push_back({windows[grows[d]].first, d});
    sort(busy.begin(), busy.end());
    int size = 1;
    while (size < (int)busy.size()) size *= 2;
    vector<int> last(2 * size, 0);  // largest r in the block, 0 once a crystal is taken out
    for (size_t j = 0; j < busy.size(); j++) last[size + j] = windows[grows[busy[j].second]].second;
    for (int v = size - 1; v; v--) last[v] = max(last[2 * v], last[2 * v + 1]);
    string harmless(n + 1, '0');
    vector<int> todo;
    for (int d = 1; d <= n; d++)
        if (grows[d] < 0) {
            harmless[d] = '1';
            todo.push_back(d);
        }
    while (!todo.empty()) {
        int f = todo.back();
        todo.pop_back();
        while (last[1] >= f) {
            int v = 1;
            while (v < size) {
                v *= 2;
                if (last[v] < f) v++;
            }
            auto [l, d] = busy[v - size];
            if (l > f) break;
            harmless[d] = '1';  // viz: mark
            todo.push_back(d);
            for (int g = l; g <= windows[grows[d]].second; g++)
                if (harmless[g] == '0') {
                    harmless[g] = '1';
                    todo.push_back(g);
                }
            last[v] = 0;
            for (v >>= 1; v; v >>= 1) last[v] = max(last[2 * v], last[2 * v + 1]);
        }
    }
    return {(int)busy.size(), harmless.substr(1)};
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m;
    cin >> n >> m;
    vector<pair<int, int>> windows(m);
    for (auto& w : windows) cin >> w.first >> w.second;
    auto answer = closableDays(n, windows);
    cout << answer.first << '\n' << answer.second << '\n';
    return 0;
}
