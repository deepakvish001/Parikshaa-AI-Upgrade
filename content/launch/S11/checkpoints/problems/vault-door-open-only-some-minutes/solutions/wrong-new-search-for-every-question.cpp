#include <bits/stdc++.h>
using namespace std;

static int commonDivisor(int a, int b) {
    while (b) {
        int c = a % b;
        a = b;
        b = c;
    }
    return a < 0 ? -a : a;
}
// passages: (u, v). questions: (t, p, r). Return a string of '0' and '1'.
string canArrive(int n, const vector<pair<int, int>>& passages, const vector<array<int, 3>>& questions) {
    vector<vector<int>> out(n + 1);
    for (auto& e : passages) out[e.first].push_back(e.second);
    vector<int> depth(n + 1, -1), order = {1};
    depth[1] = 0;
    int g = 0;
    for (size_t head = 0; head < order.size(); head++) {
        int u = order[head];
        for (int v : out[u]) {
            if (depth[v] < 0) {
                depth[v] = depth[u] + 1;
                order.push_back(v);
            } else {
                g = commonDivisor(g, depth[u] + 1 - depth[v]);  // viz: loop
            }
        }
    }
    string answer;
    for (auto& a : questions) {
        vector<int> level(n + 1, -1), queue = {1};
        level[1] = 0;
        int period = 0;
        for (size_t head = 0; head < queue.size(); head++) {
            int u = queue[head];
            for (int v : out[u]) {
                if (level[v] < 0) {
                    level[v] = level[u] + 1;
                    queue.push_back(v);
                } else {
                    period = commonDivisor(period, level[u] + 1 - level[v]);
                }
            }
        }
        int common = commonDivisor(period, a[1]);
        answer += (a[2] - depth[a[0]]) % common == 0 ? '1' : '0';  // viz: ask
    }
    return answer;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m, q;
    cin >> n >> m >> q;
    vector<pair<int, int>> passages(m);
    for (auto& e : passages) cin >> e.first >> e.second;
    vector<array<int, 3>> questions(q);
    for (auto& a : questions) cin >> a[0] >> a[1] >> a[2];
    cout << canArrive(n, passages, questions) << '\n';
    return 0;
}
