#include <bits/stdc++.h>
using namespace std;

// nxt[i] is the next airport of i, for i = 1..n. Return {home airports, loops}.
pair<int, int> returnLoops(int n, const vector<int>& nxt) {
    vector<int> landing(n + 1, 0), todo;
    for (int i = 1; i <= n; i++) landing[nxt[i]]++;
    for (int i = 1; i <= n; i++)
        if (landing[i] == 0) todo.push_back(i);
    while (!todo.empty()) {
        int a = todo.back();
        todo.pop_back();
        int b = nxt[a];
        landing[b]--;  // viz: drop
        if (landing[b] == 0) todo.push_back(b);
    }
    int home = 0, loops = 0;
    for (int s = 1; s <= n; s++) {
        if (landing[s] <= 0) continue;
        loops++;
        int at = s;
        while (landing[at] > 0) {
            landing[at] = 0;
            home++;  // viz: walk
            at = nxt[at];
        }
    }
    return {home, loops};
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<int> nxt(n + 1, 0);
    for (int i = 1; i <= n; i++) cin >> nxt[i];
    auto [home, loops] = returnLoops(n, nxt);
    cout << home << ' ' << loops << '\n';
    return 0;
}
