#include <bits/stdc++.h>
using namespace std;

// to[i] is the student who gets the chit from i. Return {run, student}.
pair<int, int> longestChit(int n, const vector<int>& to) {
    vector<int> run(n + 1, 0), pos(n + 1, 0), path;
    for (int s = 1; s <= n; s++) {
        int u = s;
        while (!run[u] && !pos[u]) {
            path.push_back(u);
            pos[u] = path.size();
            u = to[u];
        }
        if (!run[u]) {
            int first = pos[u];
            int size = path.size() - first + 1;
            while ((int)path.size() >= first) {
                int v = path.back();
                path.pop_back();
                run[v] = size;  // viz: loop
            }
        }
        while (!path.empty()) {
            int v = path.back();
            path.pop_back();
            run[v] = run[to[v]] + 1;  // viz: tail
        }
    }
    int who = 1;
    for (int s = 2; s <= n; s++)
        if (run[s] >= run[who]) who = s;
    return {run[who], who};
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<int> to(n + 1, 0);
    for (int i = 1; i <= n; i++) cin >> to[i];
    auto [best, who] = longestChit(n, to);
    cout << best << ' ' << who << '\n';
    return 0;
}
