#include <bits/stdc++.h>
using namespace std;

// Wrong: uses a queue instead of a stack. A queue calls everybody one level down
// before anybody two levels down (level by level), but a junior must finish
// her whole call tree before the next junior of the same senior is called.
int main() {
    int n;
    cin >> n;
    vector<vector<int>> kids(n + 1);
    for (int i = 2; i <= n; i++) {
        int p;
        cin >> p;
        kids[p].push_back(i);
    }
    queue<int> q;
    q.push(1);
    bool first = true;
    while (!q.empty()) {
        int u = q.front();
        q.pop();
        cout << (first ? "" : " ") << u;
        first = false;
        for (int c : kids[u]) q.push(c);
    }
    cout << '\n';
    return 0;
}
