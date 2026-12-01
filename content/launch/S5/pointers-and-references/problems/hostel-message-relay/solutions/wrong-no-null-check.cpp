#include <bits/stdc++.h>
using namespace std;

// Wrong: makes all k - 1 moves without checking for 0 (null). When the message stops early,
// cur becomes 0 and stays 0 (nxt[0] = 0), and the program prints val[0] = 0 instead of "none".
// With real pointers this line would be cur = cur->next on a nullptr: a crash.
int val[1005], nxt[1005];

int main() {
    int n, q;
    cin >> n >> q;
    for (int i = 1; i <= n; i++) cin >> val[i];
    for (int i = 1; i <= n; i++) cin >> nxt[i];
    while (q--) {
        int s, k;
        cin >> s >> k;
        int cur = s;
        for (int step = 1; step < k; step++) cur = nxt[cur];
        cout << val[cur] << '\n';
    }
    return 0;
}
