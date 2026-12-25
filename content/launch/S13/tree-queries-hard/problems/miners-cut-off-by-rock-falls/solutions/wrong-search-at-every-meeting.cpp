#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, q;
    cin >> n >> q;
    vector<int> p(n + 1, 0);
    vector<vector<int>> kids(n + 1);
    for (int i = 2; i <= n; i++) {
        cin >> p[i];
        kids[p[i]].push_back(i);
    }
    vector<char> shut(n + 1, 0);
    shut[1] = 1;
    vector<int> todo(n + 1);
    while (q--) {
        int kind, u, v;
        cin >> kind >> u;
        if (kind == 3) {
            while (!shut[u]) u = p[u];
            int size = 0;
            todo[size++] = u;
            for (int i = 0; i < size; i++) {
                for (int y : kids[todo[i]]) {
                    if (!shut[y]) todo[size++] = y;
                }
            }
            cout << size << '\n';
        } else {
            cin >> v;
            while (u != v) {
                if (u < v) swap(u, v);
                shut[u] = kind == 1;
                u = p[u];
            }
        }
    }
    return 0;
}
