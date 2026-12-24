#include <bits/stdc++.h>
using namespace std;

// plan holds n strings of . and #. Return {halls, biggest}.
pair<int, int> hallSummary(const vector<string>& plan) {
    int n = plan.size(), m = plan[0].size();
    vector<char> free_(n * m);
    for (int v = 0; v < n * m; v++) free_[v] = plan[v / m][v % m] == '.';
    int halls = 0, biggest = 0;
    const int dr[4] = {1, -1, 0, 0}, dc[4] = {0, 0, 1, -1};
    for (int start = 0; start < n * m; start++) {
        if (!free_[start]) continue;
        halls++;
        free_[start] = 0;
        vector<int> todo = {start};
        int cells = 0;
        while (!todo.empty()) {
            int v = todo.back();
            todo.pop_back();
            cells++;  // viz: visit
            for (int d = 0; d < 4; d++) {
                int a = v / m + dr[d], b = v % m + dc[d];
                if (a >= 0 && a < n && b >= 0 && b < m && free_[a * m + b]) {
                    free_[a * m + b] = 0;
                    todo.push_back(a * m + b);
                }
            }
        }
        if (cells > biggest) biggest = cells;
    }
    return {halls, biggest};
}

int main() {
    int n, m;
    cin >> n >> m;
    vector<string> plan(n);
    for (auto& row : plan) cin >> row;
    auto [halls, biggest] = hallSummary(plan);
    cout << halls << ' ' << biggest << '\n';
    return 0;
}
