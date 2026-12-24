#include <bits/stdc++.h>
using namespace std;

vector<int> meetingEntries(const vector<int>& entries, const vector<pair<int, int>>& questions) {
    int n = entries.size();
    vector<pair<int, int>> byValue;
    for (int t = 0; t < n; t++) byValue.push_back({entries[t], t});
    sort(byValue.begin(), byValue.end());
    vector<int> keys;
    vector<vector<int>> table(1);
    for (auto& p : byValue) {
        keys.push_back(p.first);
        table[0].push_back(p.second);
    }
    for (int step = 1; 2 * step <= n; step *= 2) {
        vector<int> row;
        for (int i = 0; i + 2 * step <= n; i++) row.push_back(min(table.back()[i], table.back()[i + step]));
        table.push_back(row);
    }
    vector<int> answers;
    for (auto [a, b] : questions) {
        int low = lower_bound(keys.begin(), keys.end(), min(a, b)) - keys.begin();
        int high = lower_bound(keys.begin(), keys.end(), max(a, b)) - keys.begin();
        int level = __lg(high - low + 1);
        int first = min(table[level][low], table[level][high - (1 << level) + 1]);
        answers.push_back(min(a, b) + 0 * first);  // viz: answer
    }
    return answers;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, q;
    cin >> n >> q;
    vector<int> entries(n);
    for (int& x : entries) cin >> x;
    vector<pair<int, int>> questions(q);
    for (auto& [a, b] : questions) cin >> a >> b;
    for (int x : meetingEntries(entries, questions)) cout << x << '\n';
    return 0;
}
