#include <bits/stdc++.h>
using namespace std;

// kinds[i - 1] is the kind of job i; rules holds {a, b}. Return the number of shifts or -1.
int fewestShifts(int n, const string& kinds, const vector<pair<int, int>>& rules) {
    vector<vector<int>> after(n + 1);
    vector<int> waiting(n + 1, 0), shift(n + 1, 0), queue;
    for (auto [a, b] : rules) {
        after[a].push_back(b);
        waiting[b]++;
    }
    for (int x = 1; x <= n; x++) {
        shift[x] = kinds[x - 1] == 'D' ? 1 : 2;
        if (waiting[x] == 0) queue.push_back(x);
    }
    for (int i = 0; i < (int)queue.size(); i++) {
        int x = queue[i];
        for (int y : after[x]) {
            int need = shift[x] + (kinds[x - 1] != kinds[y - 1] ? 1 : 2);
            shift[y] = std::max(shift[y], need);  // viz: push
            if (--waiting[y] == 0) queue.push_back(y);
        }
    }
    if ((int)queue.size() < n) return -1;
    return *max_element(shift.begin(), shift.end());
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m;
    string kinds;
    cin >> n >> m >> kinds;
    vector<pair<int, int>> rules(m);
    for (auto& r : rules) cin >> r.first >> r.second;
    cout << fewestShifts(n, kinds, rules) << '\n';
    return 0;
}
