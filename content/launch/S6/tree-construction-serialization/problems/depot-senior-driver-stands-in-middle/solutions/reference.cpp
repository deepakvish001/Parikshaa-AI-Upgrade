#include <bits/stdc++.h>
using namespace std;

// Return for every place the place of the boss (places start at 1).
vector<int> bossSeats(const vector<int>& years) {
    int n = years.size();
    vector<vector<int>> table{years};
    for (int width = 1; 2 * width <= n; width *= 2) {
        vector<int> row(n - 2 * width + 1);
        for (size_t i = 0; i < row.size(); i++) row[i] = std::max(table.back()[i], table.back()[i + width]);
        table.push_back(row);
    }
    vector<vector<int>> seats(100001);
    for (int i = 0; i < n; i++) seats[years[i]].push_back(i);
    vector<int> boss(n, 0);
    vector<array<int, 3>> groups{{0, n - 1, 0}};
    while (!groups.empty()) {
        auto [lo, hi, above] = groups.back();
        groups.pop_back();
        int level = __lg(hi - lo + 1);
        int top = std::max(table[level][lo], table[level][hi - (1 << level) + 1]);
        const vector<int>& places = seats[top];
        int first = lower_bound(places.begin(), places.end(), lo) - places.begin();
        int end = upper_bound(places.begin(), places.end(), hi) - places.begin();
        int head = places[(first + end - 1) / 2];
        boss[head] = above;  // viz: head
        if (head < hi) groups.push_back({head + 1, hi, head + 1});
        if (lo < head) groups.push_back({lo, head - 1, head + 1});
    }
    return boss;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<int> years(n);
    for (int& x : years) cin >> x;
    vector<int> boss = bossSeats(years);
    for (int i = 0; i < n; i++) cout << (i ? " " : "") << boss[i];
    cout << '\n';
    return 0;
}
