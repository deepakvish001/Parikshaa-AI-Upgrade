#include <bits/stdc++.h>
using namespace std;

// closed[f] is 1 for a closed floor. Return the fewest presses or -1.
int liftPresses(int n, int s, int t, int u, int d, const vector<char>& closed) {
    if (s == t) return 0;
    vector<char> seen((n + 1) * 5, 0);
    vector<pair<int, int>> frontier = {{s, 0}};
    int presses = 0;
    while (!frontier.empty()) {
        presses++;
        vector<pair<int, int>> nxt;
        for (auto [floor, code] : frontier) {
            for (int way = 0; way < 2; way++) {
                int to = way == 0 ? floor + u : floor - d;
                if (to < 1 || to > n || closed[to] || code == way * 2 + 2) continue;
                int fresh = code == way * 2 + 1 ? way * 2 + 2 : way * 2 + 1;
                if (to == t) return presses;
                if (!seen[to * 5 + fresh]) {
                    seen[to * 5 + fresh] = 1;
                    nxt.push_back({to, fresh});
                }
            }
        }
        frontier = nxt;  // viz: press
    }
    return -1;
}

int main() {
    int n, s, t, u, d, m;
    cin >> n >> s >> t >> u >> d >> m;
    vector<char> closed(n + 1, 0);
    for (int i = 0; i < m; i++) {
        int f;
        cin >> f;
        closed[f] = 1;
    }
    cout << liftPresses(n, s, t, u, d, closed) << '\n';
    return 0;
}
