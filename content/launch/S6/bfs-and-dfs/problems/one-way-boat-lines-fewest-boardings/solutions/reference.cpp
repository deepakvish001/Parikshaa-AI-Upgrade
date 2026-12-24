#include <bits/stdc++.h>
using namespace std;

// lines[i] is the list of islands of line i in sailing order. Return the fewest boardings or -1.
int fewestBoats(int n, const vector<vector<int>>& lines) {
    vector<vector<pair<int, int>>> stops(n + 1);
    vector<int> limit(lines.size());
    for (size_t i = 0; i < lines.size(); i++) {
        limit[i] = lines[i].size();
        for (size_t p = 0; p < lines[i].size(); p++) stops[lines[i][p]].push_back({(int)i, (int)p});
    }
    vector<int> boards(n + 1, -1), order{1};
    boards[1] = 0;
    for (size_t head = 0; head < order.size(); head++) {
        int x = order[head];
        for (auto [i, p] : stops[x]) {  // viz: board
            for (int q = p + 1; q < limit[i]; q++) {
                int y = lines[i][q];
                if (boards[y] < 0) {
                    boards[y] = boards[x] + 1;
                    order.push_back(y);
                }
            }
            limit[i] = min(limit[i], p);
        }
    }
    return boards[n];
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, count;
    cin >> n >> count;
    vector<vector<int>> lines(count);
    for (auto& line : lines) {
        int c;
        cin >> c;
        line.resize(c);
        for (int& x : line) cin >> x;
    }
    cout << fewestBoats(n, lines) << '\n';
    return 0;
}
