#include <bits/stdc++.h>
using namespace std;

struct Edge { int to, room, cost, twin; };
// Return the smallest price, or -1.
int cheapestWire(int R, int C, const vector<string>& board, const vector<vector<int>>& across, const vector<vector<int>>& down) {
    int source = R * C, sink = R * C + 1, V = R * C + 2;
    vector<vector<Edge>> graph(V);
    auto add = [&](int u, int v, int room, int cost) {
        graph[u].push_back({v, room, cost, (int)graph[v].size()});
        graph[v].push_back({u, 0, -cost, (int)graph[u].size() - 1});
    };
    int dark = 0, light = 0;
    for (int r = 0; r < R; r++)
        for (int c = 0; c < C; c++) {
            if (board[r][c] == '#') continue;
            int cell = r * C + c;
            if ((r + c) % 2) {
                light++;
                add(cell, sink, 2, 0);
                continue;
            }
            dark++;
            add(source, cell, 2, 0);
            if (r > 0 && board[r - 1][c] == '.') add(cell, cell - C, 1, down[r - 1][c]);
            if (r + 1 < R && board[r + 1][c] == '.') add(cell, cell + C, 1, down[r][c]);
            if (c > 0 && board[r][c - 1] == '.') add(cell, cell - 1, 1, across[r][c - 1]);
            if (c + 1 < C && board[r][c + 1] == '.') add(cell, cell + 1, 1, across[r][c]);
        }
    if (dark != light) return -1;
    vector<int> potential(V, 0);
    int total = 0;
    for (int unit = 0; unit < 2 * dark; unit++) {
        vector<int> far(V, INT_MAX);
        vector<Edge*> back(V, nullptr);
        priority_queue<pair<int, int>, vector<pair<int, int>>, greater<pair<int, int>>> queue;
        far[source] = 0;
        queue.push({0, source});
        while (!queue.empty()) {
            auto [d, u] = queue.top();
            queue.pop();
            if (d > far[u]) continue;
            for (Edge& e : graph[u]) {
                if (!e.room) continue;
                int now = d + e.cost + potential[u] - potential[e.to];
                if (now < far[e.to]) {
                    far[e.to] = now;
                    back[e.to] = &e;
                    queue.push({now, e.to});
                }
            }
        }
        if (far[sink] == INT_MAX) return -1;
        for (int v = 0; v < V; v++)
            if (far[v] != INT_MAX) potential[v] += far[v];
        total += potential[sink];  // viz: push
        for (int v = sink; v != source;) {
            Edge* e = back[v];
            e->room--;
            Edge& twin = graph[v][e->twin];
            twin.room += 0;
            v = twin.to;
        }
    }
    return total;
}

int main() {
    int R, C;
    cin >> R >> C;
    vector<string> board(R);
    for (auto& row : board) cin >> row;
    vector<vector<int>> across(R, vector<int>(C - 1)), down(R - 1, vector<int>(C));
    for (auto& row : across)
        for (int& x : row) cin >> x;
    for (auto& row : down)
        for (int& x : row) cin >> x;
    cout << cheapestWire(R, C, board, across, down) << '\n';
    return 0;
}
