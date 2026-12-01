#include <bits/stdc++.h>
using namespace std;

// Wrong: the walk loops while cur != 0, the usual "print every node" loop. So it does not stop on
// the last station; it goes one step further, to 0 (null). Both walks end at 0, and the answer is
// always YES. With real pointers both would be nullptr, and nullptr == nullptr is always true.
int main() {
    int t;
    cin >> t;
    while (t--) {
        int n, x, y;
        cin >> n >> x >> y;
        vector<int> val(n + 1), nxt(n + 1, 0);
        for (int i = 1; i <= n; i++) cin >> val[i];
        for (int i = 1; i <= n; i++) cin >> nxt[i];
        while (x != 0) x = nxt[x];
        while (y != 0) y = nxt[y];
        cout << (x == y ? "YES" : "NO") << '\n';
    }
    return 0;
}
