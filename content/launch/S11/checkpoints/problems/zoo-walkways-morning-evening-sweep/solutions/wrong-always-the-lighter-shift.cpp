#include <bits/stdc++.h>
using namespace std;

// roads holds the walkways. Return the string of shifts, or "-1".
string splitShifts(int n, const vector<pair<int, int>>& roads) {
    int m = roads.size();
    vector<vector<pair<int, int>>> near(n + 1);
    vector<int> degree(n + 1, 0);
    for (int i = 0; i < m; i++) {
        auto [a, b] = roads[i];
        near[a].push_back({b, i});
        near[b].push_back({a, i});
        degree[a]++;
        degree[b]++;
    }
    {
        vector<int> lean(n + 1, 0);
        string greedy(m, 'M');
        for (int i = 0; i < m; i++) {
            auto [a, b] = roads[i];
            int step = lean[a] + lean[b] > 0 ? -1 : 1;
            greedy[i] = step > 0 ? 'M' : 'E';
            lean[a] += step;
            lean[b] += step;
        }
        return greedy;
    }
    int total = m;
    for (int v = 1; v <= n; v++)
        if (degree[v] % 2 == 1) {
            near[v].push_back({0, total});
            near[0].push_back({v, total});
            total++;
        }
    vector<char> used(total, 0);
    string shift(total, 'M');
    vector<int> starts{0};
    for (int v = 1; v <= n; v++)
        if (degree[v] >= 4) starts.push_back(v);
    for (int v = 1; v <= n; v++) starts.push_back(v);
    for (int start : starts) {
        vector<pair<int, int>> stack{{start, -1}};
        vector<int> tour;
        while (!stack.empty()) {
            auto [v, came] = stack.back();
            auto& mine = near[v];
            while (!mine.empty() && used[mine.back().second]) mine.pop_back();
            if (!mine.empty()) {
                auto [to, e] = mine.back();
                mine.pop_back();
                used[e] = 1;
                stack.push_back({to, e});
            } else {
                stack.pop_back();
                if (came >= 0) tour.push_back(came);  // viz: tour
            }
        }
        if (start >= 1 && degree[start] == 2 && tour.size() % 2 == 1) return "-1";
        for (size_t k = 0; k < tour.size(); k++) {
            shift[tour[k]] = k % 2 == 0 ? 'M' : 'E';  // viz: paint
        }
    }
    return shift.substr(0, m);
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m;
    cin >> n >> m;
    vector<pair<int, int>> roads(m);
    for (auto& [a, b] : roads) cin >> a >> b;
    cout << splitShifts(n, roads) << '\n';
    return 0;
}
