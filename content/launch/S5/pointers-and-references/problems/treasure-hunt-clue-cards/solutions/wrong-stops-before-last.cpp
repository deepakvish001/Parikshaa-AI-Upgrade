#include <bits/stdc++.h>
using namespace std;

// Wrong: the loop asks "is there a next card?" (nxt[cur] != 0) instead of "is cur a card?" (cur != 0).
// It stops on the last card before printing it, so the last value is always missing.
int main() {
    int n, s;
    cin >> n >> s;
    vector<int> val(n + 1), nxt(n + 1);
    for (int i = 1; i <= n; i++) cin >> val[i];
    for (int i = 1; i <= n; i++) cin >> nxt[i];
    int cur = s;
    bool first = true;
    while (nxt[cur] != 0) {
        if (!first) cout << ' ';
        cout << val[cur];
        first = false;
        cur = nxt[cur];
    }
    cout << '\n';
    return 0;
}
