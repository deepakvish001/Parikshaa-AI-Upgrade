#include <bits/stdc++.h>
using namespace std;

// Wrong: the position counter starts at 0 and is increased AFTER the check,
// so the first ball is reported as position 0 and every position is one too small.
int main() {
    int t;
    cin >> t;
    while (t--) {
        int n, head, x;
        cin >> n >> head >> x;
        vector<int> run(n + 1), nxt(n + 1);
        for (int i = 1; i <= n; i++) cin >> run[i];
        for (int i = 1; i <= n; i++) cin >> nxt[i];
        vector<int> found;
        int pos = 0;
        for (int cur = head; cur != 0; cur = nxt[cur]) {
            if (run[cur] == x) found.push_back(pos);
            pos++;
        }
        cout << found.size();
        for (int p : found) cout << ' ' << p;
        cout << '\n';
    }
    return 0;
}
