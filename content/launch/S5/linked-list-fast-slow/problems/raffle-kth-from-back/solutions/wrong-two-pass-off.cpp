#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int t;
    cin >> t;
    string out;
    while (t--) {
        int n, head, k;
        cin >> n >> head >> k;
        vector<int> val(n + 1, 0), nxt(n + 1, 0);
        for (int i = 1; i <= n; i++) cin >> val[i];
        for (int i = 1; i <= n; i++) cin >> nxt[i];
        // Two passes: count the line, then walk from the front.
        int len = 0;
        for (int cur = head; cur != 0; cur = nxt[cur]) len++;
        if (k > len) {
            out += "none\n";
            continue;
        }
        // BUG: the k-th from the back is place len - k + 1, so we need len - k steps from the
        // front. Starting the counter at 1 makes it len - k - 1 steps: one person too early.
        int cur = head;
        for (int i = 1; i < len - k; i++) cur = nxt[cur];
        out += to_string(val[cur]);
        out += '\n';
    }
    cout << out;
    return 0;
}
